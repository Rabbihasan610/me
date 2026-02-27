import type { BlogPost } from "@/types/blog"

export const blogPosts: BlogPost[] = [
    {
        title: "Multi-tenant SaaS Structure in Laravel",
        slug: "multi-tenant-saas-laravel",
        date: "Feb 2026",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1400&auto=format&fit=crop",
        tags: ["Laravel", "SaaS", "Architecture"],
        excerpt: "A practical structure for building multi-tenant SaaS apps in Laravel with roles, branches, and scaling tips.",
        content: [
            "Multi-tenant SaaS means multiple organizations share the same codebase, but data and permissions remain isolated.",
            "Start with a clear tenant identifier (tenant_id) across key tables and enforce it at query level (scopes / middleware).",
            "Design your auth carefully: Super admin on central, tenant admins on tenant context, and branch users with RBAC.",
            "For scaling: cache tenant settings, index tenant_id, and keep heavy reports async (queues).",
        ],
    },
    {
        title: "React + shadcn UI Best Folder Structure",
        slug: "react-shadcn-folder-structure",
        date: "Feb 2026",
        image: "https://images.unsplash.com/photo-1581276879432-15a2b2c3c1a9?q=80&w=1400&auto=format&fit=crop",
        tags: ["React", "UI", "Structure"],
        excerpt: "How to structure pages, components, data, and UI kit for scalable React apps.",
        content: [
            "Keep pages feature-based: pages/projects, pages/blog, pages/services, etc.",
            "Use shared layout components like Navbar/Footer, and keep shadcn components inside components/ui.",
            "Store mock data in data/ and types in types/ — later you can swap to API without refactor pain.",
            "Make small reusable blocks: SectionTitle, CTASection, EmptyState, etc.",
        ],
    },
    {
        title: "POS Report PDF Design Tips",
        slug: "pos-report-pdf-design",
        date: "Feb 2026",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1400&auto=format&fit=crop",
        tags: ["POS", "PDF", "UI"],
        excerpt: "Make your PDF reports look professional: typography, spacing, tables, and print-safe layout tips.",
        content: [
            "Keep tables clean: consistent padding, align numbers right, use subtle borders, avoid heavy backgrounds.",
            "Use print-safe sizes (A4/A5) and set margins properly. Make headers clear and add summary blocks.",
            "For totals: use stronger weight + border top. For negative amounts: use red color carefully.",
            "Always test on real printer or PDF engine (DomPDF/mPDF) since CSS support differs.",
        ],
    },
]