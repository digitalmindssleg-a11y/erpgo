<?php

namespace Workdo\SupportTicket\Providers;

use App\Events\GivePermissionToRole;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use App\Events\DefaultData;
use Workdo\SupportTicket\Events\CreatePublicTicket;
use Workdo\SupportTicket\Events\CreateTicket;
use Workdo\SupportTicket\Events\ReplyTicket;
use Workdo\SupportTicket\Listeners\DataDefault;
use Workdo\SupportTicket\Listeners\GiveRoleToPermission;
use Workdo\SupportTicket\Listeners\SendPublicTicketCreatedEmail;
use Workdo\SupportTicket\Listeners\SendTicketCreatedEmail;
use Workdo\SupportTicket\Listeners\SendTicketReplyEmail;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        DefaultData::class => [
            DataDefault::class,
        ],
        GivePermissionToRole::class => [
            GiveRoleToPermission::class,
        ],
        CreateTicket::class => [
            SendTicketCreatedEmail::class
        ],
        CreatePublicTicket::class => [
            SendPublicTicketCreatedEmail::class
        ],
        ReplyTicket::class => [
            SendTicketReplyEmail::class
        ]
    ];
}