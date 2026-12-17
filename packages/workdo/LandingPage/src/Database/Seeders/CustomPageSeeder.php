<?php

namespace Workdo\LandingPage\Database\Seeders;

use Illuminate\Database\Seeder;
use Workdo\LandingPage\Models\CustomPage;

class CustomPageSeeder extends Seeder
{
    public function run()
    {
        $pages = [
            [
                'title' => 'Privacy Policy',
                'slug' => 'privacy-policy',
                'content' => '<div class="space-y-6">
                    <div>
                        <h2 class="text-2xl font-bold text-gray-900 mb-4">Data Privacy & Security</h2>
                        <p class="text-gray-600 mb-4">Last updated: ' . date('F d, Y') . '</p>
                        <p class="text-gray-600 leading-relaxed">At ERPGo SaaS, we take the security of your business data seriously. This policy outlines how we collect, use, and protect your information.</p>
                    </div>
                    
                    <div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-3">Information We Collect</h3>
                        <ul class="list-disc list-inside text-gray-600 space-y-2">
                            <li>Personal information you provide when creating an account</li>
                            <li>Usage data and analytics to improve our services</li>
                            <li>Communication preferences and settings</li>
                            <li>Technical information about your device and browser</li>
                        </ul>
                    </div>
                    
                    <div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-3">How We Use Your Information</h3>
                        <ul class="list-disc list-inside text-gray-600 space-y-2">
                            <li>To provide and maintain our services</li>
                            <li>To notify you about changes to our services</li>
                            <li>To provide customer support</li>
                            <li>To gather analysis or valuable information to improve our services</li>
                        </ul>
                    </div>
                    
                    <div class="bg-gray-50 rounded-lg p-6">
                        <h3 class="text-xl font-semibold text-gray-900 mb-3">Contact Us</h3>
                        <p class="text-gray-600">If you have any questions about this Privacy Policy, please contact us at privacy@erpgosaas.com</p>
                    </div>
                </div>',
                'meta_title' => 'Privacy Policy - How We Protect Your Data',
                'meta_description' => 'Learn about our privacy practices and how we collect, use, and protect your personal information.',
                'is_active' => true,
                'is_disabled' => true
            ],
            [
                'title' => 'Terms of Service',
                'slug' => 'terms-of-service',
                'content' => '<div class="space-y-6">
                    <div>
                        <h2 class="text-2xl font-bold text-gray-900 mb-4">Terms of Service</h2>
                        <p class="text-gray-600 mb-4">Last updated: ' . date('F d, Y') . '</p>
                        <p class="text-gray-600 leading-relaxed">These Terms of Service govern your use of our website and services. By accessing or using our service, you agree to be bound by these terms.</p>
                    </div>
                    
                    <div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-3">Acceptance of Terms</h3>
                        <p class="text-gray-600 leading-relaxed">By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
                    </div>
                    
                    <div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-3">Use License</h3>
                        <ul class="list-disc list-inside text-gray-600 space-y-2">
                            <li>Permission is granted to temporarily download one copy of the materials for personal, non-commercial transitory viewing only</li>
                            <li>This is the grant of a license, not a transfer of title</li>
                            <li>Under this license you may not modify or copy the materials</li>
                            <li>Use the materials for any commercial purpose or for any public display</li>
                        </ul>
                    </div>
                    
                    <div class="rounded-lg p-6" style="background-color: color-mix(in srgb, var(--color-primary) 5%, white);">
                        <h3 class="text-xl font-semibold text-gray-900 mb-3">Contact Information</h3>
                        <p class="text-gray-600">If you have any questions about these Terms of Service, please contact us at legal@erpgosaas.com</p>
                    </div>
                </div>',
                'meta_title' => 'Terms of Service - Legal Terms and Conditions',
                'meta_description' => 'Read our terms of service to understand the legal terms and conditions for using our website and services.',
                'is_active' => true,
                'is_disabled' => true
            ],
        ];

        foreach ($pages as $pageData) {
            CustomPage::updateOrCreate(
                ['slug' => $pageData['slug']],
                $pageData
            );
        }
    }
}