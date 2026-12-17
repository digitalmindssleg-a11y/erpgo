<?php

namespace Workdo\Taskly\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use Workdo\Taskly\Models\SharedProject;
use Workdo\Taskly\Models\Project;

class SharedProjectMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        if (str_starts_with($request->route()?->getName() ?? '', 'project.shared.')) {
            $userId = $this->getUserIdFromRequest($request);

            Inertia::share([
                'companyAllSetting' => getCompanyAllSetting($userId)
            ]);
        }

        return $next($request);
    }

    private function getUserIdFromRequest(Request $request): int
    {
        $token = $request->route('token');

        $projectId = SharedProject::decodeToken($token);
        if (!$projectId) {
            abort(404);
        }

        if ($projectId) {
            try {
                $project = Project::find($projectId);
                return $project->created_by;
            } catch (\Exception $e) {
                abort(404, 'Project not found');
            }
        }

        abort(404, 'Project not found');
    }
}
