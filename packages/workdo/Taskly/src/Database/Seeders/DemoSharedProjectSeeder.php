<?php

namespace Workdo\Taskly\Database\Seeders;

use Illuminate\Database\Seeder;
use Workdo\Taskly\Models\Project;
use Workdo\Taskly\Models\SharedProject;

class DemoSharedProjectSeeder extends Seeder
{
    public function run($userId): void
    {
        $modules = SharedProject::getAvailableModules();

        $projects = Project::where('created_by', $userId)->get();

        foreach ($projects as $project) {
            SharedProject::updateOrCreate(
                ['project_id' => $project->id],
                ['shared_modules' => array_slice($modules, 0, rand(2, count($modules)))]
            );
        }
    }
}
