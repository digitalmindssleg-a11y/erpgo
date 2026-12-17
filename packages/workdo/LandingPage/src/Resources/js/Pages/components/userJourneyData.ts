export type JourneySectionKey =
    | 'accounting_journey'
    | 'pos_journey'
    | 'projects_journey'
    | 'onboarding_journey';

export interface JourneyStepData {
    module: string;
    title: string;
    description: string;
    highlights: string[];
}

export interface JourneyConfig {
    key: JourneySectionKey;
    id: string;
    tabLabel: string;
    badge_text: string;
    title: string;
    subtitle: string;
    modules: string[];
    steps: JourneyStepData[];
}

export const USER_JOURNEY_DEFAULTS: Record<JourneySectionKey, JourneyConfig> = {
    accounting_journey: {
        key: 'accounting_journey',
        id: 'accounting-journey',
        tabLabel: 'Accounting',
        badge_text: 'Accounting User Journey',
        title: 'Smart Accounting Flow',
        subtitle:
            'Manage sales invoices, purchase bills, payments, and live Profit & Loss in one flow.',
        modules: ['Sales Invoice', 'Customer Payment', 'Purchase & Vendor Payment', 'Profit & Loss'],
        steps: [
            {
                module: 'Product & Service',
                title: 'Configure Items, Taxes & Units',
                description:
                    'Build your catalog once with item categories, tax rules, measurement units, and opening stock quantities ready for sales and billing.',
                highlights: ['Items & Categories', 'Tax & Unit Rules', 'Stock Tracking'],
            },
            {
                module: 'Sales',
                title: 'Send Proposals & Generate Invoices',
                description:
                    'Create customer proposals, convert approved quotes into sales invoices in one click, and track customer balances effortlessly.',
                highlights: ['Customer Proposals', 'Sales Invoices', '1-Click Conversion'],
            },
            {
                module: 'Accounting',
                title: 'Manage Banking, Bills & Payments',
                description:
                    'Record customer receipts, vendor bills, bank transfers, revenues, expenses, and debit or credit notes across connected bank accounts.',
                highlights: ['Bank Accounts', 'Customer & Vendor Payments', 'Revenues & Expenses'],
            },
            {
                module: 'Double Entry',
                title: 'Real-Time Ledger & Financial Reports',
                description:
                    'Every transaction automatically posts balanced debits and credits into your Chart of Accounts, Trial Balance, Profit & Loss, and Balance Sheet.',
                highlights: ['Ledger Summary', 'Trial Balance', 'Profit & Loss & Balance Sheet'],
            },
        ],
    },
    pos_journey: {
        key: 'pos_journey',
        id: 'pos-journey',
        tabLabel: 'POS',
        badge_text: 'POS User Journey',
        title: 'Fast Retail POS Checkout',
        subtitle:
            'Add products, apply discounts, complete payments, and sync inventory & accounting instantly.',
        modules: ['Inventory & Barcodes', 'POS Terminal', 'Checkout & Receipts', 'POS Reports'],
        steps: [
            {
                module: 'Inventory & Barcodes',
                title: 'Prepare Warehouse Stock & Print Barcodes',
                description:
                    'Organize products across warehouses, monitor stock levels in real time, and generate ready-to-scan product barcode labels.',
                highlights: ['Multi-Warehouse Stock', 'Print Barcode Labels', 'SKU & Category Sync'],
            },
            {
                module: 'POS Terminal',
                title: 'Scan Items & Build Live Customer Carts',
                description:
                    'Search products or scan barcodes directly into the POS register with automatic tax calculation, discounts, and customer selection.',
                highlights: ['Barcode Scanning', 'Tax & Discount Engine', 'Walk-In or Saved Customers'],
            },
            {
                module: 'Checkout & Receipts',
                title: 'Complete Payment & Print Instant Receipts',
                description:
                    'Process orders in seconds, deduct warehouse stock automatically, and generate clean printable receipts for every POS transaction.',
                highlights: ['Instant Order Creation', 'Auto Stock Deduction', 'Printable Receipts'],
            },
            {
                module: 'POS Reports',
                title: 'Track POS Orders & Performance Reports',
                description:
                    'Review daily POS orders alongside dedicated Sales, Product, and Customer reports to spot top-selling items and peak hours.',
                highlights: ['POS Orders History', 'Sales & Product Reports', 'Customer Insights'],
            },
        ],
    },
    projects_journey: {
        key: 'projects_journey',
        id: 'projects-journey',
        tabLabel: 'Projects',
        badge_text: 'Projects User Journey',
        title: 'Seamless Project Delivery',
        subtitle:
            'Plan milestones, track Kanban tasks, log timesheets, and monitor progress in real time.',
        modules: ['Project Kickoff', 'Kanban & Tasks', 'Timesheets & Bugs', 'Project Reports'],
        steps: [
            {
                module: 'Project Kickoff',
                title: 'Launch Projects with Milestones & Teams',
                description:
                    'Set project budgets, timelines, and key milestones while assigning team members and inviting clients with role-based visibility.',
                highlights: ['Milestones & Budgets', 'Team Assignment', 'Client Collaboration'],
            },
            {
                module: 'Kanban & Tasks',
                title: 'Move Deliverables Across Custom Task Stages',
                description:
                    'Organize tasks on an interactive Kanban board with customizable stages, subtasks, priorities, file attachments, and comments.',
                highlights: ['Custom Task Stages', 'Drag & Drop Kanban', 'Subtasks & Comments'],
            },
            {
                module: 'Timesheets & Bugs',
                title: 'Log Timesheets & Resolve Issues Fast',
                description:
                    'Track team hours against tasks and manage QA issues through dedicated Bug Stages so nothing slips before release.',
                highlights: ['Time Tracking', 'Bug Stages Workflow', 'Activity Timeline'],
            },
            {
                module: 'Project Reports',
                title: 'Monitor Health with Live Project Reports',
                description:
                    'View completion velocity, overdue tasks, and team workload on the Project Dashboard and export detailed Project Reports.',
                highlights: ['Project Dashboard', 'Completion Analytics', 'Exportable Reports'],
            },
        ],
    },
    onboarding_journey: {
        key: 'onboarding_journey',
        id: 'onboarding-journey',
        tabLabel: 'Employee Onboarding',
        badge_text: 'Employee Onboarding Journey',
        title: 'Streamlined Employee Onboarding',
        subtitle:
            'Hire top candidates, complete onboarding checklists, and activate HRM & payroll effortlessly.',
        modules: ['Job Postings', 'Interviews', 'Offer & Onboarding', 'HRM & Payroll'],
        steps: [
            {
                module: 'Job Postings',
                title: 'Publish Openings & Collect Applications',
                description:
                    'Create job postings with locations, job types, and custom screening questions, then centralize every candidate profile automatically.',
                highlights: ['Job Locations & Types', 'Custom Questions', 'Candidate Pipeline'],
            },
            {
                module: 'Interviews',
                title: 'Coordinate Interview Rounds & Assessments',
                description:
                    'Schedule structured interview rounds, record interviewer feedback, and evaluate candidate assessments in one unified workspace.',
                highlights: ['Interview Rounds', 'Candidate Assessments', 'Team Feedback'],
            },
            {
                module: 'Offer & Onboarding',
                title: 'Send Offers & Complete Onboarding Checklists',
                description:
                    'Issue digital job offers, track acceptance, and guide new hires through structured onboarding checklist items before day one.',
                highlights: ['Offer Management', 'Checklist Items', 'Candidate Onboarding'],
            },
            {
                module: 'HRM & Payroll',
                title: 'Activate Employee Profile, Shifts & Payroll',
                description:
                    'Transition onboarded candidates into HRM with assigned shifts, attendance tracking, leave balances, salary setup, and monthly payslips.',
                highlights: ['Employee Records', 'Shifts & Leave', 'Set Salary & Payslips'],
            },
        ],
    },
};

export const JOURNEY_SECTION_KEYS: JourneySectionKey[] = [
    'accounting_journey',
    'pos_journey',
    'projects_journey',
    'onboarding_journey',
];
