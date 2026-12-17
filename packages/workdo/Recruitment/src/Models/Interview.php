<?php

namespace Workdo\Recruitment\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Models\EmailTemplate;
use App\Models\User;
use Workdo\Recruitment\Models\Candidate;
use Workdo\Recruitment\Models\JobPosting;
use Workdo\Recruitment\Models\InterviewRound;
use Workdo\Recruitment\Models\InterviewType;
use Workdo\Recruitment\Models\InterviewFeedback;

class Interview extends Model
{
    use HasFactory;

    protected $fillable = [
        'scheduled_date',
        'scheduled_time',
        'duration',
        'location',
        'meeting_link',
        'interviewers',
        'interviewer_ids',
        'status',
        'feedback_submitted',
        'candidate_id',
        'job_id',
        'round_id',
        'interview_type_id',
        'creator_id',
        'created_by',
    ];

    protected function casts(): array
    {
        return [
            'status' => 'string',
            'feedback_submitted' => 'boolean',
            'interviewer_ids' => 'array'
        ];
    }

    public function candidate()
    {
        return $this->belongsTo(Candidate::class);
    }

    public function jobPosting()
    {
        return $this->belongsTo(JobPosting::class, 'job_id');
    }

    public function interviewRound()
    {
        return $this->belongsTo(InterviewRound::class, 'round_id');
    }

    public function interviewType()
    {
        return $this->belongsTo(InterviewType::class, 'interview_type_id');
    }

    public function interviewFeedbacks()
    {
        return $this->hasMany(InterviewFeedback::class, 'interview_id', 'id');
    }

    public static function sendInterviewCreatedEmail(Interview $interview)
    {
        try {
            $interview->loadMissing(['candidate', 'jobPosting', 'interviewRound', 'interviewType']);
            $candidate = $interview->candidate;
            if (!$candidate || empty($candidate->email)) {
                return;
            }

            $durationText = $interview->duration ? $interview->duration . ' ' . __('min') : '-';
            $userSlug = User::find($interview->created_by)?->slug;

            $emailData = [
                'candidate_name' => $candidate->first_name . ' ' . $candidate->last_name,
                'candidate_email' => $candidate->email,
                'job_title' => $interview->jobPosting?->title ?? '-',
                'round_name' => $interview->interviewRound?->name ?? '-',
                'interview_type' => $interview->interviewType?->name ?? '-',
                'scheduled_date' => $interview->scheduled_date,
                'scheduled_time' => $interview->scheduled_time,
                'duration' => $durationText,
                'location' => $interview->location ?? '-',
                'meeting_link' => $interview->meeting_link ?? '-',
                'app_url' => RecruitmentSetting::getCareerUrl($userSlug),
            ];

            EmailTemplate::sendEmailTemplate(
                'Interview Created',
                [$candidate->email],
                $emailData
            );
        } catch (\Exception $e) {
            \Log::error('Interview created email failed: ' . $e->getMessage());
        }
    }

    public static function sendInterviewStatusUpdateEmail(Interview $interview)
    {
        try {
            $interview->loadMissing(['candidate', 'jobPosting', 'interviewRound', 'interviewType']);
            $candidate = $interview->candidate;
            if (!$candidate || empty($candidate->email)) {
                return;
            }

            $statusMap = [
                '0' => 'Scheduled',
                '1' => 'Completed',
                '2' => 'Cancelled',
                '3' => 'No-show',
            ];
            $statusName = $statusMap[(string)$interview->status] ?? $interview->status;
            $durationText = $interview->duration ? $interview->duration . ' ' . __('min') : '-';
            $userSlug = User::find($interview->created_by)?->slug;

            $emailData = [
                'candidate_name' => $candidate->first_name . ' ' . $candidate->last_name,
                'candidate_email' => $candidate->email,
                'job_title' => $interview->jobPosting?->title ?? '-',
                'round_name' => $interview->interviewRound?->name ?? '-',
                'interview_type' => $interview->interviewType?->name ?? '-',
                'scheduled_date' => $interview->scheduled_date,
                'scheduled_time' => $interview->scheduled_time,
                'duration' => $durationText,
                'location' => $interview->location ?? '-',
                'meeting_link' => $interview->meeting_link ?? '-',
                'status' => $statusName,
                'interview_status' => $statusName,
                'app_url' => RecruitmentSetting::getCareerUrl($userSlug),
            ];

            EmailTemplate::sendEmailTemplate(
                'Interview Status Update',
                [$candidate->email],
                $emailData
            );
        } catch (\Exception $e) {
            \Log::error('Interview status update email failed: ' . $e->getMessage());
        }
    }
}