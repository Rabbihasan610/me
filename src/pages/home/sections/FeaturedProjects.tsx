import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

const projects = [
    { title: "Pharmacy & POS System", tag: "Contract", stack: "Laravel • Tailwind", slug: "pharmacy-pos-system" },
    { title: "Multi-tenant E-commerce SaaS", tag: "Sale", stack: "React • Laravel", slug: "multi-tenant-ecommerce-saas" },
    { title: "Courier API Integration", tag: "Consulting", stack: "Steadfast • Redx • Pathao", slug: "courier-api-integration" },
]

const tagStyle: Record<string, string> = {
    Contract: "bg-black/5 text-black border border-black/10",
    Sale: "bg-red-50 text-red-700 border border-red-100",
    Consulting: "bg-black/5 text-black border border-black/10",
}

export default function FeaturedProjects() {
    return (
        <section>
            <Container>
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <h3 className="text-2xl font-extrabold tracking-tight text-black">
                            Featured <span className="text-red-600">Projects</span>
                        </h3>
                        <p className="text-black/60 mt-2 text-base">
                            Some highlighted works & case studies
                        </p>
                    </div>

                    <Button
                        asChild
                        variant="outline"
                        className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                    >
                        <Link to="/projects">View All</Link>
                    </Button>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((p) => (
                        <Card
                            key={p.slug}
                            className="group relative p-7 border border-black/10 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-lg font-semibold text-black group-hover:text-red-600 transition-colors">
                                    {p.title}
                                </h3>

                                <Badge className={tagStyle[p.tag] ?? "bg-black/5 text-black border border-black/10"}>
                                    {p.tag}
                                </Badge>
                            </div>

                            <p className="text-sm text-black/65 mt-3 leading-relaxed">
                                <span className="text-black/50">Stack:</span> {p.stack}
                            </p>

                            <div className="mt-6 flex gap-3">
                                <Button
                                    asChild
                                    className="w-full bg-red-600 text-white hover:bg-red-700"
                                >
                                    <Link to={`/projects/${p.slug}`}>Details</Link>
                                </Button>

                                <Button
                                    asChild
                                    variant="outline"
                                    className="w-full border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                >
                                    <Link to="/contact">Contact</Link>
                                </Button>
                            </div>


                        </Card>
                    ))}
                </div>
            </Container>
        </section>
    )
}