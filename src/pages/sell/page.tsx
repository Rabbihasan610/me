import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { projects } from "@/data/projects"

export default function SellPage() {
    const [query, setQuery] = useState("")
    const [type, setType] = useState<"All" | "Sale">("Sale")

    const saleProjects = useMemo(() => {
        const q = query.trim().toLowerCase()
        return projects
            .filter((p) => (type === "Sale" ? p.tag === "Sale" : true))
            .filter((p) => {
                if (!q) return true
                const hay = (p.title + " " + p.short + " " + p.stack.join(" ")).toLowerCase()
                return hay.includes(q)
            })
    }, [query, type])

    return (
        <section className="py-6">
            <Container>
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <h3 className="text-3xl font-extrabold tracking-tight text-black">
                            Sale <span className="text-red-600">Projects</span>
                        </h3>
                        <p className="mt-2 text-black/60 text-base max-w-2xl">
                            Ready-to-deploy projects you can buy and customize—fast delivery + documentation + support.
                        </p>
                    </div>

                    <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                        <Link to="/contact">Request Price</Link>
                    </Button>
                </div>

                {/* Controls */}
                <Card className="p-5 border border-black/10 shadow-sm">
                    <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
                        <Input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search sale projects… (POS, SaaS, Reports, Admin UI)"
                            className="border-black/20"
                        />

                        <div className="flex gap-2">
                            <Button
                                variant={type === "Sale" ? "default" : "outline"}
                                className={
                                    type === "Sale"
                                        ? "bg-red-600 text-white hover:bg-red-700"
                                        : "border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                }
                                onClick={() => setType("Sale")}
                            >
                                Only Sale
                            </Button>

                            <Button
                                variant={type === "All" ? "default" : "outline"}
                                className={
                                    type === "All"
                                        ? "bg-black text-white hover:bg-black/90"
                                        : "border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                }
                                onClick={() => setType("All")}
                            >
                                Show All
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* List */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {saleProjects.map((p) => (
                        <Card
                            key={p.slug}
                            className="group relative p-7 border border-black/10 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-lg font-semibold text-black group-hover:text-red-600 transition-colors">
                                    {p.title}
                                </h3>
                                <Badge className="bg-red-50 text-red-700 border border-red-100">{p.tag}</Badge>
                            </div>

                            <p className="mt-3 text-sm text-black/65 leading-relaxed">{p.short}</p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.stack.slice(0, 4).map((s) => (
                                    <span
                                        key={s}
                                        className="text-xs font-semibold rounded-full border border-black/10 bg-white px-3 py-1 text-black/70"
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-6 flex gap-3">
                                <Button asChild className="w-full bg-red-600 text-white hover:bg-red-700">
                                    <Link to={`/projects/${p.slug}`}>View Details</Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="w-full border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                >
                                    <Link to="/contact">Buy / Quote</Link>
                                </Button>
                            </div>


                        </Card>
                    ))}
                </div>

                {saleProjects.length === 0 && (
                    <div className="mt-10 text-center text-black/60">
                        No sale projects found. Try another keyword.
                    </div>
                )}

                {/* CTA */}
                <Card className="mt-14 p-10 border border-black/10 text-center bg-white shadow-sm">
                    <h2 className="text-2xl font-bold text-black">
                        Want a Custom Version?
                    </h2>
                    <p className="mt-3 text-black/60 max-w-2xl mx-auto">
                        Tell me your requirements. I can customize any sale project for your business and provide
                        long-term support.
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