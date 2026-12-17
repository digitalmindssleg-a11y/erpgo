<?php

namespace Workdo\Taskly\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Workdo\Taskly\Models\Project;
use Workdo\Taskly\Models\SharedProject;

class SharedProjectController extends Controller
{
    public function store(Request $request, Project $project)
    {
        if (!Auth::user()->can('share-project')) {
            return redirect()->back()->with('error', __('Permission denied'));
        }

        $validated = $request->validate([
            'shared_modules' => ['required', 'array', 'min:1'],
            'shared_modules.*' => ['string', 'in:' . implode(',', SharedProject::getAvailableModules())],
            'password' => ['nullable', 'string', 'max:255'],
            'remove_password' => ['nullable', 'boolean'],
        ]);

        $existing = SharedProject::where('project_id', $project->id)->first();
        $password = $existing?->password;

        if ($request->boolean('remove_password')) {
            $password = null;
        } elseif (!empty($validated['password'])) {
            $password = Hash::make($validated['password']);
        }

        SharedProject::updateOrCreate(
            ['project_id' => $project->id],
            [
                'shared_modules' => array_values(array_unique($validated['shared_modules'])),
                'password' => $password,
            ]
        );

        return redirect()->back()->with('success', __('Project sharing settings updated successfully.'));
    }

    public function destroy(Project $project)
    {
        if (!Auth::user()->can('share-project')) {
            return redirect()->back()->with('error', __('Permission denied'));
        }

        SharedProject::where('project_id', $project->id)->delete();

        return redirect()->back()->with('success', __('Public sharing disabled for this project.'));
    }

    public function show(string $token)
    {
        $projectId = SharedProject::decodeToken($token);
        if (!$projectId) {
            abort(404);
        }

        $sharedProject = SharedProject::where('project_id', $projectId)->firstOrFail();
        $project = Project::findOrFail($projectId);

        if ($sharedProject->password && !session("shared_project_unlocked_{$sharedProject->id}")) {
            return Inertia::render('Taskly/Frontend/SharedPassword', [
                'token' => $token,
                'project' => ['name' => $project->name],
            ]);
        }

        $modules = is_array($sharedProject->shared_modules) ? $sharedProject->shared_modules : [];

        $relations = [];
        if (in_array('milestones', $modules, true)) {
            $relations[] = 'milestones';
        }
        if (in_array('tasks', $modules, true)) {
            $relations[] = 'tasks.taskStage';
            $relations[] = 'tasks.milestone';
        }
        if (in_array('bugs', $modules, true)) {
            $relations[] = 'bugs.bugStage';
        }
        if (in_array('files', $modules, true)) {
            $relations[] = 'files';
        }
        if (in_array('team', $modules, true)) {
            $relations[] = 'teamMembers:id,name,avatar,email';
            $relations[] = 'clients:id,name,avatar,email';
        }
        if (in_array('activity', $modules, true)) {
            $relations['activityLogs'] = fn ($q) => $q->with('user:id,name')->latest();
        }

        if (!empty($relations)) {
            $project->load($relations);
        }

        return Inertia::render('Taskly/Frontend/Shared', [
            'project' => [
                'id' => $project->id,
                'name' => $project->name,
                'description' => $project->description,
                'budget' => $project->budget,
                'start_date' => $project->start_date?->format('Y-m-d'),
                'end_date' => $project->end_date?->format('Y-m-d'),
                'status' => $project->status,
                'milestones' => in_array('milestones', $modules, true) ? $project->milestones : [],
                'tasks' => in_array('tasks', $modules, true)
                    ? $project->tasks->map(function ($t) {
                        return array_merge($t->toArray(), [
                            'due_date'       => $t->duration ? trim(explode(' - ', $t->duration)[1] ?? '') : null,
                        ]);
                    })
                    : [],
                'bugs' => in_array('bugs', $modules, true) ? $project->bugs : [],
                'files' => in_array('files', $modules, true) ? $project->files : [],
                'team_members' => in_array('team', $modules, true) ? $project->teamMembers : [],
                'clients' => in_array('team', $modules, true) ? $project->clients : [],
                'activity_logs' => in_array('activity', $modules, true)
                    ? $project->activityLogs->map(fn ($log) => [
                        'id'         => $log->id,
                        'log_type'   => $log->log_type,
                        'remark'     => $log->getRemark(),
                        'created_at' => $log->created_at,
                        'user'       => $log->user,
                    ])
                    : [],
            ],
            'sharedModules' => $modules,
            'token' => $token,
        ]);
    }

    public function verify(Request $request, string $token)
    {
        $projectId = SharedProject::decodeToken($token);
        if (!$projectId) {
            abort(404);
        }

        $sharedProject = SharedProject::where('project_id', $projectId)->firstOrFail();

        $request->validate([
            'password' => ['required', 'string'],
        ]);

        if (!$sharedProject->password || !Hash::check($request->password, $sharedProject->password)) {
            return redirect()->back()->withErrors([
                'password' => __('Invalid password.'),
            ]);
        }

        session(["shared_project_unlocked_{$sharedProject->id}" => true]);

        return redirect()->route('project.shared.show', $token);
    }
}
