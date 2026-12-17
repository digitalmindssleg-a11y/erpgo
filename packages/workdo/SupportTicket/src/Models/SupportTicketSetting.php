<?php

namespace Workdo\SupportTicket\Models;

use App\Models\User;
use Exception;
use Illuminate\Database\Eloquent\Model;

class SupportTicketSetting extends Model
{
    protected $fillable = [
        'key',
        'value',
        'created_by',
        'creator_id'
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public static function getAllByCompany($companyId)
    {
        return static::where('created_by', $companyId)
            ->pluck('value', 'key')
            ->toArray();
    }

    public static function set($key, $value)
    {
        return static::updateOrCreate(
            ['key' => $key, 'created_by' => creatorId()],
            ['value' => $value]
        );
    }

    public static function defaultdata($company_id)
    {
        $defaultSettings = [
            'logo_dark' => 'logo.png',
            'favicon' => 'favicon.png',
            'title_text' => 'Support Ticket System',
            'footer_text' => '© ' . date('Y') . ' Support System. All rights reserved.'
        ];

        foreach ($defaultSettings as $key => $value) {
            static::firstOrCreate(
                ['key' => $key, 'created_by' => $company_id],
                ['value' => $value, 'creator_id' => auth()->id()]
            );
        }
    }

    public static function getSupportUrl($slug)
    {

        $companyId = User::where('slug', $slug)->value('id');

        if (!$companyId) {
            return '#';
        }

        $customDomain = self::where('key', 'custom_domain')
            ->where('created_by', $companyId)
            ->value('value');

        if (!empty($customDomain)) {
            return 'https://' . $customDomain;
        }

        return route('support-ticket.public.index', [
            'slug' => $slug
        ]);
    }

    public static function getSupportPortalRoutesPrefix()
    {
        $appHost = parse_url(config('app.url'), PHP_URL_HOST);
        $currentHost = request()->getHost();
        $isCustomDomain = false;
        try {
            $isCustomDomain = self::where('key', 'custom_domain')->where('value', $currentHost)->exists();
        } catch (Exception $e) {
            // 
        }

        $isSupportTicketCustomDomain = $currentHost && $currentHost !== $appHost && !in_array($currentHost, ['localhost', '127.0.0.1']) && $isCustomDomain;

        return $isSupportTicketCustomDomain ? '' : '{slug}/public-support';
    }

    public static function getCompanySlug(){

        $actualUserSlug = 'default';

        if (auth()->user()->type == 'company') {
            $actualUserSlug = auth()->user()->slug ?? 'default';
        } else {
            $createdByUser = User::find(creatorId());
            if ($createdByUser) {
                $actualUserSlug = $createdByUser->slug ?? 'default';
            }
        }
        return $actualUserSlug;
    }

}
