<?php

namespace Workdo\SupportTicket\Listeners;

use Workdo\SupportTicket\Events\ReplyTicket;
use App\Models\EmailTemplate;
use App\Models\User;
use Workdo\SupportTicket\Models\SupportTicketSetting;

class SendTicketReplyEmail
{
    public function handle(ReplyTicket $event)
    {
        $ticket = $event->ticket;
        $companySlug = User::find($ticket->created_by)?->slug;
        if (Module_is_active('SupportTicket', $ticket->created_by)) {
            if (!empty(company_setting('New Ticket Reply', $ticket->created_by)) && company_setting('New Ticket Reply', $ticket->created_by) == true) {
                $uArr = [
                    'ticket_name' => $ticket->name,
                    'ticket_id' => $ticket->ticket_id,
                    'email' => $ticket->email,
                    'reply_description' => $ticket->description,
                    'app_url' => SupportTicketSetting::getSupportUrl($companySlug)
                ];
                EmailTemplate::sendEmailTemplate('New Ticket Reply', [$ticket->email], $uArr, $ticket->created_by);
            }
        }

    }
}