<?php

namespace Workdo\LandingPage\Database\Seeders;

use Illuminate\Database\Seeder;
use Workdo\LandingPage\Models\LandingPageSetting;
use Illuminate\Support\Facades\Log;

class LandingPageSettingSeeder extends Seeder
{
    public function run()
    {
        if (LandingPageSetting::exists()) {
            return;
        }

        try {
            LandingPageSetting::create($this->getDefaultSettings());
        } catch (\Exception $e) {
            Log::error('Failed to seed landing page settings: ' . $e->getMessage());
            throw $e;
        }
    }

    private function getDefaultSettings(): array
    {
        return [
            'company_name' => 'ERPGo SaaS',
            'contact_email' => 'support@erpgosaas.com',
            'contact_phone' => '+1 (555) 123-4567',
            'contact_address' => '123 Business Ave, City, State 12345',
            'config_sections' => $this->getDefaultConfigSections()
        ];
    }

    private function getDefaultConfigSections(): array
    {
        return [
            'sections' => $this->getDefaultSections(),
            'section_visibility' => $this->getDefaultVisibility(),
            'section_order' => $this->getDefaultOrder(),
            'colors' => $this->getDefaultColors()
        ];
    }

    private function getDefaultSections(): array
    {
        return [
            'hero' => [
                'variant' => 'hero5',
                'title' => 'The Complete Cloud ERP Platform for Modern Enterprises',
                'subtitle' => 'Streamline your entire business lifecycle, from finance to operations, with ERPGo SaaS. One platform, infinite possibilities.',
                'announcement_text' => 'New: Advanced analytics Dashboard',
                'primary_button_text' => 'Start Free Trial',
                'primary_button_link' => route('register'),
                'secondary_button_text' => 'Login',
                'secondary_button_link' => route('login'),
                'highlight_text' => 'ERPGo SaaS',
                'show_preview_tabs' => true,
                'preview_tabs' => [
                    [
                        'title' => 'Accounting',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/accounting.png',
                    ],
                    [
                        'title' => 'HRM',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/hrm.png',
                    ],
                    [
                        'title' => 'Projects',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/project.png',
                    ],
                    [
                        'title' => 'POS',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/pos.png',
                    ],
                ],
                'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/hero.png',
            ],
            'header' => [
                'variant' => 'floating',
                'sticky' => true,
                'transparent' => true,
                'blur_effect' => true,
                'show_login' => true,
                'button_style' => 'gradient',
                'company_name' => 'ERPGo SaaS',
                'cta_text' => 'Get Started',
                'login_text' => 'Sign In',
                'enable_pricing_link' => true,
                'navigation_items' => [
                    ['text' => 'Home', 'href' => route('landing.page')],
                    ['text' => 'Features', 'href' => route('landing.page') . '/#features'],
                    ['text' => 'Modules', 'href' => route('landing.page') . '/#modules'],
                    ['text' => 'FAQ', 'href' => route('landing.page') . '/#faq'],
                    ['text' => 'About Us', 'href' => route('landing.page') . '/#about'],
                    ['text' => 'Contact Us', 'href' => route('landing.page') . '/#contact'],
                    ['text' => 'Privacy Policy', 'href' => '/page/privacy-policy', 'type' => 'page'],
                    ['text' => 'Terms of Service', 'href' => '/page/terms-of-service', 'type' => 'page'],
                    ['text' => 'Benefits', 'href' => route('landing.page') . '/#benefits'],
                    ['text' => 'Gallery', 'href' => route('landing.page') . '/#gallery']
                ]
            ],
            'stats' => [
                'variant' => 'stats2',
                'stats' => [
                    ['label' => 'Businesses Trust Us', 'value' => '20,000+'],
                    ['label' => 'Uptime Guarantee', 'value' => '99.9%'],
                    ['label' => 'Customer Support', 'value' => '24/7'],
                    ['label' => 'Countries Worldwide', 'value' => '70+'],
                ],
            ],
            'about' => [
                'layout' => 'image-right',
                'is_background' => false,
                'badge_text' => 'About Us',
                'title' => 'About ERPGo SaaS',
                'description' => 'Built for ambitious teams that demand clarity, speed, and control across every department.',
                'story_title' => 'Empowering Modern Enterprises',
                'story_highlight' => 'One connected cloud ERP built for speed, clarity, and effortless scale.',
                'story_content' => 'Founded to eliminate fragmented spreadsheets and disconnected tools, ERPGo SaaS gives growing companies a single source of truth across accounting, HR, CRM, projects, and retail operations.',
                'image' => '',
                'parallax' => false,
                'image_title' => 'Built for Modern Enterprises',
                'image_subtitle' => 'Unified automation for teams of all sizes.',
                'image_icon' => 'sparkles',
                'stats' => [
                    ['value' => '5+ Years', 'label' => 'Platform Innovation', 'color' => '#10b77f'],
                    ['value' => '20,000+', 'label' => 'Active Workspaces', 'color' => '#059669'],
                    ['value' => '99.9%', 'label' => 'Uptime Reliability', 'color' => '#065f46'],
                ],
                'values_title' => 'Our Core Principles',
                'values_subtitle' => 'The guiding foundations shaping everything we deliver.',
                'values' => [
                    ['icon' => 'target', 'title' => 'Our Mission', 'description' => 'To empower growing businesses with an all-in-one cloud ERP that unifies finance, HR, sales, and operations.'],
                    ['icon' => 'heart', 'title' => 'Our Values', 'description' => 'We prioritize clarity, speed, and reliability so every team can collaborate effortlessly without tool sprawl.'],
                    ['icon' => 'award', 'title' => 'Our Commitment', 'description' => 'Delivering enterprise-grade security, continuous innovation, and responsive support to help your business scale.'],
                    ['icon' => 'lightbulb', 'title' => 'Our Vision', 'description' => 'A connected workplace where real-time insights and automation turn complex operations into effortless growth.'],
                ],
            ],
            'features' => [
                'variant' => 'features7',
                'label' => 'Features',
                'title' => 'Powerful Features',
                'subtitle' => 'Everything your business needs in one integrated platform',
                'columns' => 3,
                'show_icons' => true,
                'features' => $this->getDefaultFeatures(),
            ],
            'modules' => [
                'variant' => 'modules6',
                'title' => 'Complete Business Solutions',
                'subtitle' => 'Discover our comprehensive modules designed to streamline every aspect of your business operations',
                'modules' => [
                    [
                        'key' => 'hrm',
                        'label' => 'Human Resources',
                        'title' => 'HRM System',
                        'description' => 'Transform your human resource operations with a comprehensive suite for the entire employee lifecycle. Efficiently manage recruitment, onboarding, attendance, and payroll processing while ensuring compliance. foster a positive workplace culture with performance tracking and self-service portals that empower your workforce to thrive.',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/hrm.png',
                    ],
                    [
                        'key' => 'account',
                        'label' => 'Accounting & Finance',
                        'title' => 'Accounting System',
                        'description' => 'Take command of your financial data with an advanced double-entry accounting system designed for accuracy and speed. Automate complex billing cycles, reconcile bank transactions in seconds, and generate insightful financial reports that give you a clear picture of your profitability. Securely manage assets, liabilities, and equity with enterprise-grade precision.',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/accounting.png',
                    ],
                    [
                        'key' => 'taskly',
                        'label' => 'Project Management',
                        'title' => 'Task & Project System',
                        'description' => 'Deliver projects on time and within budget using our robust project management tools. Visualize workflows with interactive Kanban boards and Gantt charts, enabling seamless collaboration among teams. Track milestones, allocate resources effectively, and monitor productivity in real-time to ensure every project is a success story.',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/project.png',
                    ],
                    [
                        'key' => 'crm',
                        'label' => 'CRM & Sales',
                        'title' => 'CRM System',
                        'description' => 'Supercharge your sales engine with a customer relationship management (CRM) system that turns leads into loyal clients. Track every interaction, manage sales pipelines with drag-and-drop ease, and automate follow-ups to never miss an opportunity. Analyze customer behavior to tailor your strategies and close deals faster than ever before.',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/crm.png',
                    ],
                    [
                        'key' => 'pos',
                        'label' => 'Point of Sale',
                        'title' => 'POS System',
                        'description' => 'Revolutionize your retail operations with a lightning-fast Point of Sale (POS) system that keeps your business moving. synchronize inventory across multiple warehouses in real-time, process transactions securely, and manage customer loyalty programs effortlessly. From the checkout counter to the back office, ensure smooth, error-free operations.',
                        'image' => 'packages/workdo/LandingPage/src/Resources/assets/img/pos.png',
                    ],
                ],
            ],
            'accounting_journey' => [
                'badge_text' => 'Accounting User Journey',
                'title' => 'Smart Accounting Flow',
                'subtitle' => 'Manage sales invoices, purchase bills, payments, and live Profit & Loss in one flow.',
            ],
            'pos_journey' => [
                'badge_text' => 'POS User Journey',
                'title' => 'Fast Retail POS Checkout',
                'subtitle' => 'Add products, apply discounts, complete payments, and sync inventory & accounting instantly.',
            ],
            'projects_journey' => [
                'badge_text' => 'Projects User Journey',
                'title' => 'Seamless Project Delivery',
                'subtitle' => 'Plan milestones, track Kanban tasks, log timesheets, and monitor progress in real time.',
            ],
            'onboarding_journey' => [
                'badge_text' => 'Employee Onboarding Journey',
                'title' => 'Streamlined Employee Onboarding',
                'subtitle' => 'Hire top candidates, complete onboarding checklists, and activate HRM & payroll effortlessly.',
            ],
            'benefits' => [
                'variant' => 'benefits6',
                'title' => 'Why Choose ERPGo SaaS?',
                'benefits' => [
                    ['title' => 'Unified Business Ecosystem', 'description' => 'Breakdown silos between your business functions. Our integrated modules for HRM, Accounting, CRM, Projects, and POS work in perfect harmony to provide a unified data source for your entire enterprise.', 'icon' => 'Building2'],
                    ['title' => 'Strategic Human Resource Management', 'description' => 'Transform your workforce management. Efficiently handle recruitment, onboarding, and attendance while ensuring compliant payroll processing. Empower your team with self-service portals and performance tracking.', 'icon' => 'Users'],
                    ['title' => 'Professional Financial Precision', 'description' => 'Ensure absolute accuracy with our robust accounting system. Automate billing cycles, reconcile bank transactions, and manage assets with enterprise-grade precision, providing a crystal-clear view of your financial health.', 'icon' => 'Calculator'],
                    ['title' => 'Dynamic Project & Task Mastery', 'description' => 'Deliver projects on time and within budget. Visualize complex workflows with Kanban boards and Gantt charts, enabling seamless collaboration. Track milestones and allocate resources effectively for maximum productivity.', 'icon' => 'FolderOpen'],
                    ['title' => 'Integrated Sales & CRM Growth Engine', 'description' => 'Supercharge your revenue streams. Track every customer interaction, manage sales pipelines with ease, and streamline retail operations with our lightning-fast POS system to close deals faster.', 'icon' => 'CreditCard'],
                    ['title' => 'Comprehensive Reporting & Analytics', 'description' => 'Make informed decisions with real-time insights at your fingertips. Generate detailed reports across finance, sales, and operations. Visualize performance trends through intuitive charts to drive strategic growth.', 'icon' => 'TrendingUp'],
                ],
            ],
            'gallery' => [
                'variant' => 'gallery6',
                'label' => 'Gallery',
                'title' => 'Explore the Platform',
                'subtitle' => 'Explore our product in action',
                'images' => [
                    'packages/workdo/LandingPage/src/Resources/assets/img/gallery1.jpeg',
                    'packages/workdo/LandingPage/src/Resources/assets/img/gallery2.jpeg',
                    'packages/workdo/LandingPage/src/Resources/assets/img/gallery3.jpeg',
                    'packages/workdo/LandingPage/src/Resources/assets/img/gallery4.jpeg',
                    'packages/workdo/LandingPage/src/Resources/assets/img/gallery5.jpeg',
                    'packages/workdo/LandingPage/src/Resources/assets/img/gallery6.jpeg',
                    'packages/workdo/LandingPage/src/Resources/assets/img/gallery7.jpeg',
                ],
            ],
            'team' => [
                'badge_text' => 'Our People',
                'title' => 'Meet Our Leadership Team',
                'subtitle' => 'We are a passionate team of innovators, designers, and problem solvers committed to making business management effortless.',
                'show_cta' => true,
                'cta_enabled' => true,
                'cta_title' => 'Want to Join Our team?',
                'cta_description' => "We're always looking for talented individuals to shape the future of business management.",
                'cta_button_text' => 'View Open Positions',
                'cta_button_link' => '#contact',
                'members' => [
                    [
                        'name' => 'Sarah Jenkins',
                        'role' => 'Chief Executive Officer',
                        'bio' => 'Visionary tech leader with 12+ years spearheading enterprise cloud and modern ERP platforms.',
                        'linkedin' => 'https://linkedin.com',
                        'twitter' => 'https://x.com',
                        'email' => 'sarah@example.com',
                    ],
                    [
                        'name' => 'Marcus Chen',
                        'role' => 'Chief Technology Officer',
                        'bio' => 'Distributed systems architect dedicated to rock-solid infrastructure, data privacy, and AI automation.',
                        'linkedin' => 'https://linkedin.com',
                        'twitter' => 'https://x.com',
                        'email' => 'marcus@example.com',
                    ],
                    [
                        'name' => 'Elena Rostova',
                        'role' => 'Head of Product Design',
                        'bio' => 'User experience advocate crafting intuitive, human-centric workflows that empower modern teams.',
                        'linkedin' => 'https://linkedin.com',
                        'twitter' => 'https://x.com',
                        'email' => 'elena@example.com',
                    ],
                    [
                        'name' => 'David Patel',
                        'role' => 'VP of People & Culture',
                        'bio' => 'Champion of modern workplace dynamics, organizational wellness, and progressive talent development.',
                        'linkedin' => 'https://linkedin.com',
                        'twitter' => 'https://x.com',
                        'email' => 'david@example.com',
                    ],
                ],
            ],
            'testimonials' => [
                'badge_text' => 'Testimonials',
                'title' => 'Why Businesses Trust Us? Hear It From Them!',
                'subtitle' => 'Hear how businesses across industries are transforming the way they work with our platform',
                'layout' => 'featured',
                'rating_score' => '5/5',
                'reviews_count' => '600+ Verified Reviews',
                'trust_description' => 'Customer experiences that speak for themselves',
                'trust_title' => 'Trusted by Businesses Worldwide',
                'trust_stats' => [
                    ['value' => '500+', 'label' => 'Companies Served'],
                    ['value' => '99%', 'label' => 'Customer Satisfaction'],
                    ['value' => '25K+', 'label' => 'Active Teams'],
                ],
                'testimonials' => [
                    [
                        'id' => 1,
                        'name' => 'Rushangi Agrawal',
                        'role' => 'Marketing Director',
                        'company' => 'Apex Media Group',
                        'rating' => 5,
                        'content' => 'ERPGo SaaS unified our finance, CRM, and project workflows in one place. Onboarding was seamless and our team productivity jumped within the first month.',
                    ],
                    [
                        'id' => 2,
                        'name' => 'Alice Johnson',
                        'role' => 'Managing Partner',
                        'company' => 'Global Advisory Ltd.',
                        'rating' => 5,
                        'content' => 'Automated billing cycles and real-time bank reconciliation eliminated hours of manual spreadsheet work every week for our accounting team.',
                    ],
                    [
                        'id' => 3,
                        'name' => 'Robert Smith',
                        'role' => 'Operations Lead',
                        'company' => 'Innovate Studio',
                        'rating' => 5,
                        'content' => 'Having HRM, Kanban project tracking, and client invoicing connected under one roof gives our leadership complete visibility across every department.',
                    ],
                    [
                        'id' => 4,
                        'name' => 'Maria Davis',
                        'role' => 'Founder & CEO',
                        'company' => 'BrightFuture Agency',
                        'rating' => 5,
                        'content' => 'Real-time analytics allow us to track revenue, expenses, and team capacity with complete clarity. It has dramatically improved our decision-making speed.',
                    ],
                    [
                        'id' => 5,
                        'name' => 'David Lee',
                        'role' => 'Business Consultant',
                        'company' => 'NextGen Consulting',
                        'rating' => 5,
                        'content' => 'Managing multi-branch operations and role-based permissions is effortless. Our clients love the clean portal and fast turnaround times.',
                    ],
                    [
                        'id' => 6,
                        'name' => 'Samantha Green',
                        'role' => 'Sales Executive',
                        'company' => 'Velocity Ventures',
                        'rating' => 5,
                        'content' => 'Our sales pipeline and POS checkout stay perfectly synced with inventory and accounting. Closing deals and generating invoices takes seconds.',
                    ],
                ],
            ],
            'faq' => [
                'badge_text' => 'FAQ & Knowledge Base',
                'title' => 'Frequently Asked Questions',
                'subtitle' => "Everything you need to know about our all-in-one ERP platform. Can't find the answer you're looking for? Reach out anytime.",
                'cta_text' => 'Still have questions?',
                'button_text' => 'Contact Support',
                'faqs' => [
                    [
                        'question' => 'What modules are included in ERPGo SaaS?',
                        'answer' => 'ERPGo SaaS brings together Accounting, HRM, CRM, Project Management, and POS into a single unified cloud platform so your teams share real-time data without switching tools.',
                    ],
                    [
                        'question' => 'Can I manage multiple companies or branches from one account?',
                        'answer' => 'Yes! ERPGo SaaS supports multi-workspace and multi-branch management with isolated data, custom roles, and consolidated reporting across your entire organization.',
                    ],
                    [
                        'question' => 'How secure is our financial and employee data?',
                        'answer' => 'We use encrypted connections, granular role-based permissions, audit trails, and automated backups to keep your accounting, payroll, and client records protected.',
                    ],
                    [
                        'question' => 'Can we upgrade, downgrade, or switch subscription plans anytime?',
                        'answer' => 'Yes, you can upgrade or change your subscription plan at any time as your business grows, with instant access to additional users, storage, and add-on modules.',
                    ],
                    [
                        'question' => 'Does ERPGo SaaS support automated invoicing and bank reconciliation?',
                        'answer' => 'Yes, our Accounting module automates recurring invoices, tax calculations, expense tracking, and bank reconciliation with real-time financial statements.',
                    ],
                    [
                        'question' => 'Can teams collaborate on tasks with Kanban boards and Gantt charts?',
                        'answer' => 'Absolutely. Our Project Management module includes Kanban boards, Gantt timelines, milestone tracking, timesheets, and client portals for seamless delivery.',
                    ],
                    [
                        'question' => 'Is payroll and attendance tracking automated in HRM?',
                        'answer' => 'Yes, the HRM module handles employee onboarding, attendance, leave approvals, payslip generation, and performance reviews in one streamlined workflow.',
                    ],
                    [
                        'question' => 'Do you offer customer support and onboarding assistance?',
                        'answer' => 'Yes, our support team is available to help you configure modules, import existing data, and train your team so you can launch quickly with confidence.',
                    ],
                ],
            ],
            'contact' => [
                'badge_text' => 'Contact Us',
                'title' => 'Get in Touch',
                'subtitle' => 'Have questions about ERPGo SaaS? Our team is ready to help you streamline your operations and scale with confidence.',
                'form_title' => 'Send us a Message',
                'info_title' => 'Contact Information',
                'info_description' => "We're here to help and answer any questions you might have about ERPGo SaaS. We look forward to hearing from you.",
                'faqs' => [
                    [
                        'question' => 'How quickly do you respond to inquiries?',
                        'answer' => 'Our team typically responds to all contact inquiries within 24 business hours.',
                    ],
                    [
                        'question' => 'Can I request a live demo of ERPGo SaaS?',
                        'answer' => 'Yes! Send us a message with your business requirements and our product specialists will schedule a personalized walkthrough.',
                    ],
                ],
            ],
            'cta' => [
                'variant' => 'cta1',
                'title' => 'Ready to Transform Your Business?',
                'subtitle' => 'Join thousands of businesses already using ERPGo SaaS to streamline their operations.',
                'primary_button' => 'Start Free Trial',
                'primary_button_link' => route('register'),
                'secondary_button' => 'Contact Sales',
                'secondary_button_link' => '#contact',
            ],
            'pricing' => [
                'title' => 'Flexible Pricing Plans',
                'subtitle' => 'Choose the perfect subscription plan for your business needs',
                'default_subscription_type' => 'pre-package',
                'default_price_type' => 'monthly',
                'show_pre_package' => true,
                'show_monthly_yearly_toggle' => true,
                'empty_message' => 'No plans available. Check back later for new pricing plans.',
            ],
            'footer' => [
                'variant' => 'footer1',
                'description' => 'The complete business management solution for modern enterprises.',
                'email' => 'support@erpgosaas.com',
                'phone' => '+1 (555) 123-4567',
                'newsletter_title' => 'Join Our Community',
                'newsletter_description' => 'Subscribe to our newsletter for the latest business insights and updates.',
                'newsletter_button_text' => 'Subscribe',
                'copyright_text' => '© 2026 ERPGo SaaS. All rights reserved.',
                'social_links' => [
                    ['name' => 'Facebook', 'icon' => 'Facebook', 'href' => '#'],
                    ['name' => 'Twitter', 'icon' => 'Twitter', 'href' => '#'],
                    ['name' => 'LinkedIn', 'icon' => 'Linkedin', 'href' => '#'],
                    ['name' => 'Youtube', 'icon' => 'Youtube', 'href' => '#'],
                ],
                'navigation_sections' => [
                    [
                        'title' => 'Product',
                        'links' => [
                            ['text' => 'Features', 'href' => route('landing.page') . '/#features', 'type' => 'link', 'target' => '_self'],
                            ['text' => 'Pricing', 'href' => route('pricing.page'), 'type' => 'link', 'target' => '_self'],
                        ],
                    ],
                    [
                        'title' => 'Company',
                        'links' => [
                            ['text' => 'About', 'href' => route('landing.page') . '/#about', 'type' => 'link', 'target' => '_self'],
                            ['text' => 'Contact', 'href' => route('landing.page') . '/#contact', 'type' => 'link', 'target' => '_self'],
                        ],
                    ],
                    [
                        'title' => 'Support',
                        'links' => [
                            ['text' => 'Help Center', 'href' => route('landing.page') . '/#contact', 'type' => 'link', 'target' => '_self'],
                            ['text' => 'FAQ', 'href' => route('landing.page') . '/#faq', 'type' => 'link', 'target' => '_self'],
                        ],
                    ],
                    [
                        'title' => 'Legal',
                        'links' => [
                            ['text' => 'Privacy Policy', 'href' => '/page/privacy-policy', 'type' => 'page', 'target' => '_self'],
                            ['text' => 'Terms of Service', 'href' => '/page/terms-of-service', 'type' => 'page', 'target' => '_self'],
                        ],
                    ],
                ],
            ],
        ];
    }

    private function getDefaultFeatures(): array
    {
        return [
            ['title' => 'ERP System', 'description' => 'Streamline core operations.', 'icon' => 'Building2'],
            ['title' => 'Accounting System', 'description' => 'Track finances with accuracy.', 'icon' => 'Calculator'],
            ['title' => 'CRM System', 'description' => 'Boost sales and client loyalty.', 'icon' => 'Users'],
            ['title' => 'POS System', 'description' => 'Fast checkout for retail stores.', 'icon' => 'CreditCard'],
            ['title' => 'HRM System', 'description' => 'Simplify HR, leave, and payroll.', 'icon' => 'UserCheck'],
            ['title' => 'Project System', 'description' => 'Plan tasks and track delivery.', 'icon' => 'FolderOpen'],
        ];
    }

    private function getDefaultVisibility(): array
    {
        return [
            'header' => true,
            'hero' => true,
            'stats' => true,
            'about' => true,
            'features' => true,
            'modules' => true,
            'accounting_journey' => true,
            'pos_journey' => true,
            'projects_journey' => true,
            'onboarding_journey' => true,
            'benefits' => true,
            'gallery' => true,
            'team' => true,
            'testimonials' => true,
            'faq' => true,
            'contact' => true,
            'cta' => true,
            'footer' => true,
            'pricing' => true,
        ];
    }

    private function getDefaultOrder(): array
    {
        return ['header', 'hero', 'stats', 'features', 'modules', 'accounting_journey', 'pos_journey', 'projects_journey', 'onboarding_journey', 'benefits', 'about', 'gallery', 'team', 'testimonials', 'faq', 'contact', 'cta', 'footer'];
    }

    private function getDefaultColors(): array
    {
        return [
            'primary' => '#10b77f',
            'secondary' => '#059669',
            'accent' => '#065f46',
            'bg_type' => 'gradient',
            'bg_shape' => 'strips',
            'gradient_direction' => 'diagonal',
        ];
    }
}
