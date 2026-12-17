<?php

namespace Workdo\SupportTicket\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use App\Classes\Module;
use Workdo\SupportTicket\Models\SupportTicketSetting;

class SupportTicketSharedDataMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        $host = $request->getHost();
        $appHost = parse_url(config('app.url'), PHP_URL_HOST);
        $isCustomDomain = $host && $host !== $appHost && !in_array($host, ['localhost', '127.0.0.1']);

        if ($isCustomDomain) {
            $setting = SupportTicketSetting::where('key', 'custom_domain')
                ->where('value', $host)
                ->first();

            if ($setting) {
                $customUser = User::find($setting->created_by);
                if ($customUser) {
                    if ($request->route()) {
                        $existingParameters = $request->route()->parameters();
                        unset($existingParameters['slug']);
                        $request->route()->parameters = array_merge(
                            ['slug' => $customUser->slug],
                            $existingParameters
                        );
                    }

                    $this->shareData($request, $customUser, $customUser->slug);

                    $currentRouteName = $request->route()?->getName();
                    $path = trim($request->path(), '/');

                    // On custom domains, only allow support ticket routes
                    if ($currentRouteName && !str_starts_with($currentRouteName, 'support-ticket.public.')) {
                        return redirect()->route('support-ticket.public.index');
                    }
                }
            }
        }

        // Standard slug-based routing on primary domain
        $currentRouteName = $request->route()?->getName();
        if ($currentRouteName && str_starts_with($currentRouteName, 'support-ticket.public.')) {
            $userId = $this->getUserIdFromRequest($request);
            
            $user = User::find($userId);
            $slug = $request->route('slug') ?? $user?->slug;
            $this->shareData($request, $user, $slug);
        }

        return $next($request);
    }

    private function shareData(Request $request, ?User $user, ?string $slug): void
    {
        if (!$user) {
            return;
        }

        $userId = $user->id;
        $sanitizedUserSlug = $slug ? htmlspecialchars($slug, ENT_QUOTES, 'UTF-8') : null;
        $allSettings = SupportTicketSetting::getAllByCompany($userId);

        Inertia::share([
            'companyAllSetting' => getCompanyAllSetting($userId),
            'slug' => $sanitizedUserSlug,
            'auth' => [
                'user' => ['activatedPackages' => ActivatedModule($userId ?? null)],
            ],
            'packages' => (new Module())->allModules(),
            'imageUrlPrefix' => $user ? getImageUrlPrefix() : url('/'),
            'seo_data' => [
                'meta_title' => $allSettings['meta_title'] ?? '',
                'meta_description' => $allSettings['meta_description'] ?? '',
                'meta_keywords' => $allSettings['meta_keywords'] ?? '',
                'meta_image' => getImagePath($allSettings['meta_image'] ?? 'packages/workdo/SupportTicket/src/Resources/assets/images/logo.png')
            ]
        ]);
    }

    private function getUserIdFromRequest(Request $request): int
    {
        $slug = $request->route('slug');
        if ($slug) {
            try {
                $user = User::where('slug', $slug)->first();
                if ($user) {
                    return $user->id;
                }
            } catch (\Exception $e) {
                \Log::error('Database error in SupportTicketSharedDataMiddleware: ' . $e->getMessage());
                abort(500, 'Database error');
            }
        }
        
        abort(404, 'Support ticket page not found');
    }
}