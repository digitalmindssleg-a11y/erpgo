<?php

namespace Workdo\SupportTicket\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Workdo\SupportTicket\Models\SupportTicketSetting;
use Workdo\SupportTicket\Http\Requests\StoreBrandSettingsRequest;
use Workdo\SupportTicket\Events\UpdateBrandSettings;

class SupportTicketSettingController extends Controller
{
    public function brandSettings()
    {
        if(Auth::user()->can('manage-support-ticket-brand-settings')){
            $supportTicketSettings = SupportTicketSetting::getAllByCompany(creatorId());

            return Inertia::render('SupportTicket/SystemSetup/BrandSettings/Index', [
                'settings' => $supportTicketSettings
            ]);
        }
        return back()->with('error', __('Permission denied'));
    }

    public function updateBrandSettings(StoreBrandSettingsRequest $request)
    {
        if(Auth::user()->can('edit-support-ticket-brand-settings')){
            $settings = $request->all();

            if (isset($settings['logo_dark'])) {
                $settings['logo_dark'] = basename($settings['logo_dark']);
            }

            if (isset($settings['favicon'])) {
                $settings['favicon'] = basename($settings['favicon']);
            }

            foreach ($settings as $key => $value) {
                if (in_array($key, ['logo_dark', 'favicon', 'titleText', 'footerText'])) {
                    SupportTicketSetting::set($key, $value);
                }
            }

            return redirect()->back()->with('success', __('The brand setting details are saved successfully.'));
        }
        else{
            return redirect()->back()->with('error', __('Permission denied'));
        }
    }

    public function seoSettings()
    {
        if (Auth::user()->can('manage-support-ticket-seo-settings')) {
            $settings = SupportTicketSetting::where('created_by', creatorId())
                ->whereIn('key', ['meta_title', 'meta_description', 'meta_keywords', 'meta_image'])
                ->pluck('value', 'key')
                ->toArray();

            return Inertia::render('SupportTicket/SystemSetup/SeoSettings/Index', [
                'settings' => [
                    'metaTitle' => $settings['meta_title'] ?? '',
                    'metaDescription' => $settings['meta_description'] ?? '',
                    'metaKeywords' => $settings['meta_keywords'] ?? '',
                    'metaImage' => $settings['meta_image'] ?? 'packages/workdo/SupportTicket/src/Resources/assets/images/logo.png',
                ]
            ]);
        } else {
            return back()->with('error', __('Permission denied'));
        }
    }

    public function updateSeoSettings(Request $request)
    {
        if (Auth::user()->can('manage-support-ticket-seo-settings')) {
            $request->validate([
                'settings.metaTitle' => 'required|string|max:100',
                'settings.metaDescription' => 'required|string|max:160',
                'settings.metaKeywords' => 'nullable|string|max:500',
                'settings.metaImage' => 'nullable|string|max:500',
            ], [
                'settings.metaTitle.required' => __('Meta Title is required.'),
                'settings.metaTitle.max' => __('Meta Title must not exceed 100 characters.'),
                'settings.metaDescription.required' => __('Meta Description is required.'),
                'settings.metaDescription.max' => __('Meta Description must not exceed 160 characters.'),
                'settings.metaKeywords.max' => __('Meta Keywords must not exceed 500 characters.'),
                'settings.metaImage.max' => __('Meta Image path is too long.'),
            ]);

            $settings = $request->input('settings', []);
            $settingsMap = [
                'metaTitle' => 'meta_title',
                'metaDescription' => 'meta_description',
                'metaKeywords' => 'meta_keywords',
                'metaImage' => 'meta_image',
            ];

            foreach ($settings as $key => $value) {
                if (isset($settingsMap[$key])) {
                    SupportTicketSetting::updateOrCreate(
                        ['key' => $settingsMap[$key], 'created_by' => creatorId()],
                        ['value' => $value ?? '', 'updated_at' => now()]
                    );
                }
            }

            return back()->with('success', __('The SEO settings have been updated successfully.'));
        } else {
            return back()->with('error', __('Permission denied'));
        }
    }

    public function customDomain()
    {
        if (Auth::user()->can('manage-support-ticket-custom-domain')) {
            $setting = SupportTicketSetting::where('created_by', creatorId())
                ->where('key', 'custom_domain')
                ->first();

            $serverIp = '***.**.**.**';
            if (!checkDemo()) {
                $appHost = parse_url(config('app.url'), PHP_URL_HOST) ?: request()->getHost();
                $serverIp = request()->server('SERVER_ADDR');
                if (empty($serverIp) || in_array($serverIp, ['127.0.0.1', '::1'])) {
                    $resolved = gethostbyname($appHost);
                    if (filter_var($resolved, FILTER_VALIDATE_IP) && !in_array($resolved, ['127.0.0.1', '::1'])) {
                        $serverIp = $resolved;
                    } else {
                        $hostResolved = gethostbyname(gethostname());
                        if (filter_var($hostResolved, FILTER_VALIDATE_IP) && !in_array($hostResolved, ['127.0.0.1', '::1'])) {
                            $serverIp = $hostResolved;
                        }
                    }
                }
            }

            return Inertia::render('SupportTicket/SystemSetup/CustomDomain/Index', [
                'customDomain' => $setting ? $setting->value : '',
                'serverIp' => $serverIp ?: '**.**.**.**',
            ]);
        } else {
            return back()->with('error', __('Permission denied'));
        }
    }

    public function updateCustomDomain(Request $request)
    {
        if (Auth::user()->can('manage-support-ticket-custom-domain')) {
            $request->validate([
                'custom_domain' => 'nullable|string|max:255',
            ]);

            $customDomain = $request->input('custom_domain');
            if (!empty($customDomain)) {
                $customDomain = strtolower(trim($customDomain));
                $customDomain = preg_replace('#^https?://#', '', rtrim($customDomain, '/'));
            }

            if(isCustomDomainExists($customDomain, creatorId(), 'SupportTicket')){
                return back()->with('error', __('This custom domain is already in use.'));
            }

            SupportTicketSetting::updateOrCreate(
                ['key' => 'custom_domain', 'created_by' => creatorId()],
                ['value' => $customDomain ?? '', 'updated_at' => now()]
            );

            return back()->with('success', __('The custom domain settings have been updated successfully.'));
        } else {
            return back()->with('error', __('Permission denied'));
        }
    }


}