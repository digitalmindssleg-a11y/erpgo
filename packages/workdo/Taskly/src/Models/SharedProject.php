<?php

namespace Workdo\Taskly\Models;

use Illuminate\Database\Eloquent\Model;

class SharedProject extends Model
{
    protected $table = 'shared_projects';

    protected $fillable = [
        'project_id',
        'shared_modules',
        'password',
    ];

    protected function casts(): array
    {
        return [
            'shared_modules' => 'array',
        ];
    }

    public static function getAvailableModules(): array
    {
        return ['overview', 'milestones', 'tasks', 'bugs', 'files', 'team', 'activity'];
    }

    public function project()
    {
        return $this->belongsTo(Project::class);
    }

    public static function encodeToken(int $projectId): string
    {
        return base64_encode($projectId);
    }

    public static function decodeToken(string $token): ?int
    {
        return base64_decode($token);
    }
}
