import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

const chips = ["Laravel", "React", "Vue", "Tailwind", "SaaS", "POS", "API"]

const timeline = [
    {
        title: "Now (2026)",
        desc: "Focused on building SaaS, POS, and scalable web systems for Bangladesh + international clients.",
    },
    {
        title: "Next 2 Years",
        desc: "Create 2–3 ready-to-sell products (POS, e-commerce, admin UI kits) and improve team workflow & delivery speed.",
    },
    {
        title: "5-Year Goal",
        desc: "Build a strong software company brand, launch multiple SaaS products, and serve international markets consistently.",
    },
]

const education = [
    { title: "Education (Summary)", desc: "Add your institute, degree, and year here." },
    { title: "Key Strengths", desc: "Problem solving, planning architecture, clean UI, and maintainable backend." },
]

const working = [
    { title: "Working Summary", desc: "3+ years of experience in Laravel + Vue/React projects, business applications and APIs." },
    { title: "Current Focus", desc: "Multi-tenant SaaS, e-commerce, POS, courier/payment integration, admin dashboards." },
]

const career = [
    { title: "Career Summary", desc: "Full-stack developer focused on modern UI + scalable backend architecture." },
    { title: "Client Support", desc: "Support & maintenance, bug fixes, upgrades, deployment help and 24/7 support for active clients." },
]

const experiences = [
    {
        role: "Laravel & Frontend Developer",
        company: "Freelance / Client Projects",
        period: "2023 - Present",
        points: [
            "Built POS, inventory, invoice systems with reporting (PDF).",
            "Developed SaaS modules: tenant, branch, roles & permission.",
            "API integrations: payments, couriers, webhooks, dashboards.",
        ],
    },
    {
        role: "Web Application Developer",
        company: "Company/Team Projects (optional)",
        period: "Add year range",
        points: [
            "Worked on admin panels, UI components, and reusable template systems.",
            "Improved performance, DB queries, caching & clean structure.",
        ],
    },
]

const training = [
    { title: "Training Summary", desc: "Add your courses/training (Laravel, React, UI/UX, DevOps, etc.)." },
    { title: "Self Learning", desc: "Continuous learning from documentation, real projects, and problem solving." },
]

export default function ProfilePage() {
    return (
        <section className="py-14">
            <Container>
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
                    <div className="max-w-3xl">
                        <h3 className="text-3xl font-extrabold tracking-tight text-black">
                            Profile <span className="text-red-600">Overview</span>
                        </h3>
                        <p className="mt-3 text-black/60 text-base leading-relaxed">
                            I’m <span className="font-semibold text-black">Rabbi Hasan</span> — a full-stack developer building
                            modern web products with <span className="font-semibold text-black">React</span> and{" "}
                            <span className="font-semibold text-black">Laravel</span>.
                            I focus on clean UI, strong backend architecture, and long-term maintainability.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {chips.map((c) => (
                                <Badge key={c} className="bg-red-50 text-red-700 border border-red-100">
                                    {c}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                            <Link to="/contact">Contact</Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                        >
                            <Link to="/cv">Download CV</Link>
                        </Button>
                    </div>
                </div>

                {/* Mission / Vision / 5 years */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card className="p-7 border border-black/10 bg-white shadow-sm">
                        <h2 className="text-xl font-bold text-black">
                            Mission <span className="text-red-600">•</span>
                        </h2>
                        <p className="mt-3 text-black/65 leading-relaxed">
                            Build reliable and user-friendly web systems that help businesses grow — with clean UI, secure backend,
                            and maintainable codebase.
                        </p>
                    </Card>

                    <Card className="p-7 border border-black/10 bg-white shadow-sm">
                        <h2 className="text-xl font-bold text-black">
                            Vision <span className="text-red-600">•</span>
                        </h2>
                        <p className="mt-3 text-black/65 leading-relaxed">
                            Build a recognized software brand from Bangladesh, deliver world-class SaaS products,
                            and serve international markets with consistency.
                        </p>
                    </Card>

                    <Card className="p-7 border border-black/10 bg-white shadow-sm">
                        <h2 className="text-xl font-bold text-black">
                            5-Year Goal <span className="text-red-600">•</span>
                        </h2>
                        <p className="mt-3 text-black/65 leading-relaxed">
                            Become a strong product-based company, publish multiple ready-to-sell solutions,
                            and scale services for global clients with a stable team.
                        </p>
                    </Card>
                </div>

                {/* Timeline */}
                <div className="mt-10">
                    <div className="flex items-end justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl font-extrabold tracking-tight text-black">
                                Roadmap <span className="text-red-600">Timeline</span>
                            </h2>
                            <p className="text-black/60 mt-2">Where I am now and where I want to go.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {timeline.map((t) => (
                            <Card key={t.title} className="p-7 border border-black/10 bg-white shadow-sm">
                                <div className="flex items-center gap-3">
                                    <span className="h-3 w-3 rounded-full bg-red-600" />
                                    <h3 className="font-semibold text-black">{t.title}</h3>
                                </div>
                                <p className="mt-3 text-black/65 leading-relaxed">{t.desc}</p>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Summaries */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card className="p-7 border border-black/10 bg-white shadow-sm">
                        <h2 className="text-xl font-bold text-black">
                            Education <span className="text-red-600">Summary</span>
                        </h2>
                        <div className="mt-4 space-y-4">
                            {education.map((x) => (
                                <div key={x.title} className="border-l-2 border-red-600 pl-4">
                                    <p className="font-semibold text-black">{x.title}</p>
                                    <p className="text-sm text-black/65 mt-1">{x.desc}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-7 border border-black/10 bg-white shadow-sm">
                        <h2 className="text-xl font-bold text-black">
                            Working <span className="text-red-600">Summary</span>
                        </h2>
                        <div className="mt-4 space-y-4">
                            {working.map((x) => (
                                <div key={x.title} className="border-l-2 border-red-600 pl-4">
                                    <p className="font-semibold text-black">{x.title}</p>
                                    <p className="text-sm text-black/65 mt-1">{x.desc}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-7 border border-black/10 bg-white shadow-sm">
                        <h2 className="text-xl font-bold text-black">
                            Career <span className="text-red-600">Summary</span>
                        </h2>
                        <div className="mt-4 space-y-4">
                            {career.map((x) => (
                                <div key={x.title} className="border-l-2 border-red-600 pl-4">
                                    <p className="font-semibold text-black">{x.title}</p>
                                    <p className="text-sm text-black/65 mt-1">{x.desc}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Experience */}
                <div className="mt-10">
                    <h2 className="text-2xl font-extrabold tracking-tight text-black">
                        Professional <span className="text-red-600">Experience</span>
                    </h2>
                    <p className="text-black/60 mt-2">Real work highlights and responsibilities.</p>

                    <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {experiences.map((e) => (
                            <Card key={e.role} className="p-7 border border-black/10 bg-white shadow-sm">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="text-lg font-semibold text-black">{e.role}</h3>
                                        <p className="text-sm text-black/60 mt-1">
                                            {e.company} • {e.period}
                                        </p>
                                    </div>
                                    <Badge className="bg-red-50 text-red-700 border border-red-100">Experience</Badge>
                                </div>

                                <ul className="mt-5 space-y-3">
                                    {e.points.map((p) => (
                                        <li key={p} className="flex gap-3">
                                            <span className="mt-2 h-2 w-2 rounded-full bg-red-600" />
                                            <span className="text-black/70">{p}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Training */}
                <div className="mt-10">
                    <h2 className="text-2xl font-extrabold tracking-tight text-black">
                        Training <span className="text-red-600">Summary</span>
                    </h2>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {training.map((t) => (
                            <Card key={t.title} className="p-7 border border-black/10 bg-white shadow-sm">
                                <h3 className="font-semibold text-black">{t.title}</h3>
                                <p className="text-sm text-black/65 mt-2 leading-relaxed">{t.desc}</p>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <Card className="mt-12 p-10 border border-black/10 bg-white shadow-sm text-center">
                    <h2 className="text-2xl font-bold text-black">
                        Want to work with me?
                    </h2>
                    <p className="mt-3 text-black/60 max-w-2xl mx-auto">
                        You can hire me for a contract project, buy a ready system, or book consulting for your SaaS planning.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                        <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                            <Link to="/contact">Contact Now</Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                        >
                            <Link to="/consulting">Book Consulting</Link>
                        </Button>
                    </div>
                </Card>
            </Container>
        </section>
    )
}