<?php

namespace Workdo\LandingPage\Database\Seeders;

use Illuminate\Database\Seeder;
use Faker\Factory as Faker;
use Workdo\LandingPage\Models\Contact;

class DemoContactsSeeder extends Seeder
{
    public function run()
    {
        $contactInquiries = [
            [
                'subject' => 'Product Demo Request',
                'message' => 'Hello, I am interested in learning more about your product. Could you please arrange a demo and explain its key features?'
            ],
            [
                'subject' => 'Pricing Information',
                'message' => 'I would like to know more about your pricing plans and available subscription options. Please share the details.'
            ],
            [
                'subject' => 'Custom Development Inquiry',
                'message' => 'We are looking for a customized solution for our business. Could you let us know whether custom development services are available?'
            ],
            [
                'subject' => 'Technical Support',
                'message' => 'I am experiencing an issue while using your application. Some features are not working as expected. Could your support team assist me?'
            ],
            [
                'subject' => 'Partnership Opportunity',
                'message' => 'We are interested in exploring a potential business partnership with your company. Please let us know whom we can contact to discuss this further.'
            ],
            [
                'subject' => 'Account Registration Issue',
                'message' => 'I am unable to complete the account registration process. The page displays an error after submitting my details. Please help me resolve this issue.'
            ],
            [
                'subject' => 'Feature Availability',
                'message' => 'I would like to know whether your platform supports automated email notifications and customer management features.'
            ],
            [
                'subject' => 'Request for Product Information',
                'message' => 'Could you please share detailed information about your product, including its main functionalities, system requirements, and benefits?'
            ],
            [
                'subject' => 'Payment and Billing Inquiry',
                'message' => 'I would like to know which payment methods are supported and whether you provide invoices for subscription payments.'
            ],
            [
                'subject' => 'Integration Support',
                'message' => 'We are planning to integrate your application with our existing business software. Please let us know about the available API and integration options.'
            ],
            [
                'subject' => 'Website Development Services',
                'message' => 'We are planning to develop a new business website and would like to know more about your website development services and estimated project costs.'
            ],
            [
                'subject' => 'Request for a Callback',
                'message' => 'I am interested in your services and would appreciate it if someone from your sales team could contact me to discuss my requirements.'
            ],
            [
                'subject' => 'Subscription Upgrade',
                'message' => 'I am currently using a basic subscription plan and would like to upgrade to a higher plan. Please guide me through the upgrade process.'
            ],
            [
                'subject' => 'Customer Support Availability',
                'message' => 'Could you please share your customer support working hours and the available channels for reporting technical issues?'
            ],
            [
                'subject' => 'General Business Inquiry',
                'message' => 'Hello, I would like to learn more about your company and the solutions you offer. Please share your company profile and service details.'
            ],
        ];

        $faker = Faker::create();

        if (Contact::exists()) {
            return;   // contact already exists
        }

        foreach ($contactInquiries as $contact) {
            Contact::create([
                'name' => $faker->name(),
                'email' => $faker->email(),
                'subject' => $contact['subject'],
                'message' => $contact['message'],
            ]);
        }
    }
}
