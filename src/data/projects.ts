import type { Project } from "@/types/project"

export const projects: Project[] = [
    {
        title: "Pharmacy POS System",
        slug: "pharmacy-pos-system",
        tag: "Contract",
        stack: ["Laravel", "Tailwind", "MySQL", "PDF Reports"],
        short: "POS + inventory + invoice + profit report for pharmacy.",
        overview:
            "A complete pharmacy POS system with stock management, batch/expiry handling, purchase/sales, customer ledger, and PDF reporting.",
        features: [
            "Sales & Purchase workflow",
            "Batch & expiry tracking",
            "Profit/Loss & PDF reports",
            "Role-based access",
            "Barcode search + fast checkout",
        ],
        links: { demo: "https://example.com" },
    },
    {
        title: "Multi-tenant E-commerce SaaS",
        slug: "multi-tenant-ecommerce-saas",
        tag: "Sale",
        stack: ["React", "Laravel", "Sanctum", "Tailwind", "Multi-tenant"],
        short: "SaaS e-commerce with tenant/branch, roles & permissions.",
        overview:
            "A SaaS-ready multi-tenant e-commerce platform where each organization can manage branches, users, and permissions with shared codebase.",
        features: [
            "Tenant + Branch system",
            "Roles & permissions per tenant",
            "Inventory + POS module ready",
            "Reports with export/PDF",
            "Settings & customization",
        ],
        links: { live: "https://example.com" },
    },
    {
        title: "Courier API Integration Suite",
        slug: "courier-api-integration",
        tag: "Consulting",
        stack: ["Laravel", "HTTP Client", "Webhooks", "Steadfast", "Redx"],
        short: "Pathao/Redx/Steadfast integration with tracking & success rate.",
        overview:
            "Courier integration layer with unified API, shipment creation, webhook processing, status mapping, and delivery success analytics.",
        features: [
            "Unified courier provider interface",
            "Shipment create + tracking",
            "Webhook status updates",
            "Delivery success analytics",
            "History + logs + retry handling",
        ],
    },

    // add more (minimum 10)
    {
        title: "Loan Management SaaS",
        slug: "loan-management-saas",
        tag: "Sale",
        stack: ["Laravel", "Vue", "RBAC", "Reports"],
        short: "Organization-based loan management with roles & permissions.",
        overview:
            "A SaaS loan management system with multi-organization support, loan schedules, collections, and reports.",
        features: ["Organizations", "Loan schedules", "Collections", "RBAC", "Reports"],
    },
    {
        title: "School Admission & Fee System",
        slug: "school-admission-fee-system",
        tag: "Contract",
        stack: ["Laravel", "Tailwind", "Payments"],
        short: "Admission, student profiles, fee collection & receipts.",
        overview:
            "A complete school system for admission, students, classes, fee collection, and printable receipts.",
        features: ["Admission workflow", "Fee collection", "Receipts", "Student profiles", "Reports"],
    },
    {
        title: "Content Automation Dashboard",
        slug: "content-automation-dashboard",
        tag: "Contract",
        stack: ["React", "API", "Scheduling"],
        short: "Social post scheduling & automation dashboard.",
        overview:
            "A dashboard to create, schedule and manage social content with analytics and queue management.",
        features: ["Create & schedule posts", "Queue", "Analytics", "Team roles", "Templates"],
    },
    {
        title: "Blog + CMS Setup",
        slug: "blog-cms-setup",
        tag: "Consulting",
        stack: ["Laravel", "Filament", "SEO"],
        short: "SEO-ready blog CMS with admin panel.",
        overview:
            "A blog CMS setup with Filament admin, slug system, tags, categories, and SEO metadata.",
        features: ["Posts", "Tags/Categories", "SEO fields", "Draft/Publish", "Image upload"],
    },
    {
        title: "E-commerce POS Reports Pack",
        slug: "pos-reports-pack",
        tag: "Sale",
        stack: ["Laravel", "PDF", "Charts"],
        short: "Ready report templates: Sales, Profit/Loss, Stock, VAT.",
        overview:
            "A report pack that includes clean UI + PDF templates for key POS analytics.",
        features: ["Sales report", "Profit/Loss", "Stock report", "VAT report", "PDF export"],
    },
    {
        title: "Payment Gateway Integration",
        slug: "payment-gateway-integration",
        tag: "Consulting",
        stack: ["Laravel", "Stripe", "SSLCommerz", "bKash"],
        short: "Secure payment integration & webhook handling.",
        overview:
            "Payment integration service with secure callback/webhook handling, logs, and reconciliation.",
        features: ["Payment flows", "Webhooks", "Security", "Refund flow", "Logs"],
    },
    {
        title: "Admin Dashboard UI Kit",
        slug: "admin-dashboard-ui-kit",
        tag: "Sale",
        stack: ["React", "Tailwind", "Components"],
        short: "Premium dashboard UI components & layouts.",
        overview:
            "A reusable admin UI kit with pages, components, responsive layout and animations.",
        features: ["Layouts", "Tables", "Forms", "Charts ready", "Responsive"],
    },
]