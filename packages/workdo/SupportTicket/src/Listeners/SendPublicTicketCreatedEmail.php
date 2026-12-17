<?php

namespace Workdo\SupportTicket\Listeners;

use Workdo\SupportTicket\Events\CreatePublicTicket;
use App\Models\EmailTemplate;
use App\Models\User;
use Illuminate\Support\Facades\Crypt;
use Workdo\SupportTicket\Models\SupportTicketSetting;

class SendPublicTicketCreatedEmail
{
    public function handle(CreatePublicTicket $event)
    {
        $ticket = $event->ticket;
        if (Module_is_active('SupportTicket', $ticket->created_by)) {
            if (!empty(company_setting('New Ticket', $ticket->created_by)) && company_setting('New Ticket', $ticket->created_by) == true) {

                $ticketHash = Crypt::encrypt($ticket->id);
                $companySlug = User::find($ticket->created_by)?->slug;
                $ticketLink = route('support-ticket.public.show', ['slug' => $companySlug, 'id' => Crypt::encrypt($ticket->id)]);
                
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
                            ->with('success', __('The Ticket has been created successfully') . ' <a href="' . $ticketLink . '"><b>' . __('Your unique ticket link is this.') . '</b></a>')
                            ->with('error', __('E-Mail has been not sent.'));
                    }
                } catch (\Exception $e) {
                    return redirect()->back()->with('error', __('Ticket not found'));
                }
            }
        }
    }
}