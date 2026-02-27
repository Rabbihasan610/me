import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Link } from "react-router-dom"

const skills = ["Laravel", "React", "Vue", "Tailwind", "shadcn/ui", "Filament", "API", "Multi-tenant SaaS", "POS"]

const plans = [
    {
        title: "Part-time / Monthly",
        price: "BDT / USD (Negotiable)",
        desc: "Best for ongoing development & support.",
        points: ["Weekly deliveries", "Bug fixes + new features", "Priority support", "Long-term planning"],
    },
    {
        title: "Project Based",
        price: "Fixed budget",
        desc: "Best for one-time complete delivery.",
        points: ["Scope + timeline", "Clean codebase", "Documentation", "Delivery + support"],
    },
    {
        title: "Hourly Consulting",
        price: "Per hour",
        desc: "Best for quick expert help.",
        points: ["Architecture review", "Performance fix", "API/payment guidance", "Action plan"],
    },
]

const process = [
    { title: "1) Requirements", desc: "You explain what you need (pages, features, deadline)." },
    { title: "2) Plan + Estimate", desc: "I share timeline + cost breakdown + tech plan." },
    { title: "3) Development", desc: "Weekly progress + clean UI + stable backend." },
    { title: "4) Delivery + Support", desc: "Handover + documentation + long-term support." },
]

export default function HireMePage() {
    return (
        <section className="py-14">
            <Container>
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
                    <div className="max-w-3xl">
                        <h3 className="text-3xl font-extrabold tracking-tight text-black">
                            Hire <span className="text-red-600">Me</span>
                        </h3>
                        <p className="mt-3 text-black/60 text-base leading-relaxed">
                            I build modern web apps (SaaS, POS, E-commerce, Admin panels) with strong architecture and clean UI.
                            Bangladesh + International clients welcome.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {skills.map((s) => (
                                <Badge key={s} className="bg-red-50 text-red-700 border border-red-100">
                                    {s}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                            <Link to="/quote">Get Quote</Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                        >
                            <Link to="/contact">Contact</Link>
                        </Button>
                    </div>
                </div>

                {/* Plans */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {plans.map((p) => (
                        <Card key={p.title} className="group relative p-7 border border-black/10 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                            <h3 className="text-lg font-semibold text-black group-hover:text-red-600 transition-colors">
                                {p.title}
                            </h3>
                            <p className="mt-2 text-black/60">{p.desc}</p>
                            <p className="mt-4 text-2xl font-extrabold text-black">{p.price}</p>

                            <ul className="mt-5 space-y-3">
                                {p.points.map((x) => (
                                    <li key={x} className="flex gap-3">
                                        <span className="mt-2 h-2 w-2 rounded-full bg-red-600" />
                                        <span className="text-black/70">{x}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button asChild className="mt-6 w-full bg-red-600 text-white hover:bg-red-700">
                                <Link to="/quote">Request This Plan</Link>
                            </Button>

                        </Card>
                    ))}
                </div>

                {/* Process */}
                <div className="mt-12">
                    <h2 className="text-2xl font-extrabold tracking-tight text-black">
                        Work <span className="text-red-600">Process</span>
                    </h2>
                    <p className="mt-2 text-black/60">Simple, transparent, and professional.</p>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {process.map((s) => (
                            <Card key={s.title} className="p-6 border border-black/10 bg-white shadow-sm">
                                <div className="flex items-center gap-3">
                                    <span className="h-3 w-3 rounded-full bg-red-600" />
                                    <h3 className="font-semibold text-black">{s.title}</h3>
                                </div>
                                <p className="mt-3 text-sm text-black/65 leading-relaxed">{s.desc}</p>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <Card className="mt-12 p-10 border border-black/10 bg-white shadow-sm text-center">
                    <h2 className="text-2xl font-bold text-black">Ready to start?</h2>
                    <p className="mt-3 text-black/60 max-w-2xl mx-auto">
                        Send your requirements— I will provide full plan, timeline, cost breakdown and execution strategy.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                        <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                            <Link to="/quote">Get Quote</Link>
                        </Button>
                        <Button asChild variant="outline" className="border-black/20 text-black hover:border-red-600 hover:text-red-600">
                            <Link to="/contact">Contact</Link>
                        </Button>
                    </div>
                </Card>
            </Container>
        </section>
    )
}