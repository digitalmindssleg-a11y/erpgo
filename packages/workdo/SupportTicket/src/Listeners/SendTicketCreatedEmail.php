<?php

namespace Workdo\SupportTicket\Listeners;

use Workdo\SupportTicket\Events\CreateTicket;
use App\Models\EmailTemplate;
use App\Models\User;
use Illuminate\Support\Facades\Crypt;
use Workdo\SupportTicket\Models\SupportTicketSetting;

class SendTicketCreatedEmail
{
    public function handle(CreateTicket $event)
    {
        if (Module_is_active('SupportTicket')) {
            if (!empty(company_setting('New Ticket')) && company_setting('New Ticket') == true) {

                $ticket = $event->ticket;
                $ticketHash = Crypt::encrypt($ticket->id);
                $companySlug = User::find(creatorId())?->slug;
                
                $obj = [
                    'ticket_name' => $ticket->name,
                    'email' => $ticket->email,
                    'ticket_id' => $ticket->ticket_id,
                    'ticket_url' => SupportTicketSetting::getSupportUrl($companySlug) . "/show/" . $ticketHash,
                    'app_url' => SupportTicketSetting::getSupportUrl($companySlug)
                ];

                try {
                    $message = EmailTemplate::sendEmailTemplate('New Ticket', [$ticket->email], $obj, $ticket->created_by);
                    if ($message['is_success'] == false && !empty($message['error'])) {
                        return back()
                            ->with('success', __('The ticket has been created successfully.'))
                            ->with('error', $message['error']);
                    }
                } catch (\Exception $e) {
                    return redirect()->back()->with('error', __('Ticket not found'));
                }
            }
        }
    }
}