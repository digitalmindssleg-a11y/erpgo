<?php

namespace Workdo\Recruitment\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Workdo\Recruitment\Models\JobPosting;

class SubmitApplicationRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        $maxUploadSize = (int) (admin_setting('maxUploadSize') ?? 10) * 1024;

        $jobId = $this->route('id');
        $job = is_numeric($jobId) ? JobPosting::find($jobId) : JobPosting::findByEncryptedId($jobId);
        $applicant = $job && is_array($job->applicant) ? $job->applicant : [];
        $visibility = $job && is_array($job->visibility) ? $job->visibility : [];

        $genderRule = in_array('gender', $applicant) ? 'required|in:male,female,other' : 'nullable|in:male,female,other';
        $dobRule = in_array('date_of_birth', $applicant) ? 'required|date|before:today' : 'nullable|date|before:today';

        $isAddressEnabled = in_array('address', $applicant);
        $addressRule = $isAddressEnabled ? 'required|max:255' : 'nullable|max:255';
        $countryRule = $isAddressEnabled ? 'required|max:100' : 'nullable|max:100';
        $stateRule = $isAddressEnabled ? 'required|max:100' : 'nullable|max:100';
        $cityRule = $isAddressEnabled ? 'required|max:100' : 'nullable|max:100';
        $zipCodeRule = $isAddressEnabled ? 'required|max:20' : 'nullable|max:20';

        $profilePhotoRule = in_array('profile_image', $visibility)
            ? 'required|file|mimes:jpeg,jpg,png,gif|max:' . $maxUploadSize
            : 'nullable|file|mimes:jpeg,jpg,png,gif|max:' . $maxUploadSize;

        $resumeRule = in_array('resume', $visibility)
            ? 'required|file|max:' . $maxUploadSize
            : 'nullable|file|max:' . $maxUploadSize;

        $coverLetterRule = in_array('cover_letter', $visibility)
            ? 'required|file|max:' . $maxUploadSize
            : 'nullable|file|max:' . $maxUploadSize;

        return [
            'name' => 'required|max:200',
            'email' => 'required|email',
            'phone' => 'nullable|max:20',
            'dateOfBirth' => $dobRule,
            'address' => $addressRule,
            'country' => $countryRule,
            'state' => $stateRule,
            'city' => $cityRule,
            'zip_code' => $zipCodeRule,
            'gender' => $genderRule,
            'currentCompany' => 'nullable|max:100',
            'currentPosition' => 'nullable|max:100',
            'experienceYears' => 'required|integer|min:0',
            'currentSalary' => 'nullable|numeric|min:0',
            'expectedSalary' => 'nullable|numeric|min:0',
            'noticePeriod' => 'nullable|max:50',
            'skills' => 'nullable',
            'education' => 'nullable',
            'portfolioUrl' => 'nullable|url|max:255',
            'linkedinUrl' => 'nullable|url|max:255',
            'profilePhoto' => $profilePhotoRule,
            'resume' => $resumeRule,
            'coverLetter' => $coverLetterRule
        ];
    }
}
