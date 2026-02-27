import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { projects } from "@/data/projects"
import type { ProjectTag } from "@/types/project"

const TAGS: ProjectTag[] = ["Sale", "Contract", "Consulting"]

export default function ProjectsPage() {
    const [query, setQuery] = useState("")
    const [activeTag, setActiveTag] = useState<ProjectTag | "All">("All")
    const [sort, setSort] = useState<"latest" | "title">("latest")

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()

        let list = projects.filter((p) => {
            const matchTag = activeTag === "All" ? true : p.tag === activeTag
            const hay = (p.title + " " + p.short + " " + p.stack.join(" ")).toLowerCase()
            const matchQuery = q ? hay.includes(q) : true
            return matchTag && matchQuery
        })

        if (sort === "title") {
            list = [...list].sort((a, b) => a.title.localeCompare(b.title))
        }

        return list
    }, [query, activeTag, sort])

    return (
        <section className="py-14">
            <Container>
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <h3 className="text-2xl font-extrabold tracking-tight text-black">
                            Projects <span className="text-red-600">Showcase</span>
                        </h3>
                        <p className="mt-2 text-black/60 text-base max-w-2xl">
                            Browse sale projects, contract works, and consulting solutions. Search by title, stack or keywords.
                        </p>
                    </div>

                    <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                        <Link to="/contact">Start a Project</Link>
                    </Button>
                </div>

                {/* Controls */}
                <Card className="p-5 border border-black/10 shadow-sm">
                    <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
                        {/* Search */}
                        <div className="flex-1">
                            <Input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search projects… (e.g. POS, SaaS, Laravel, React)"
                                className="border-black/20"
                            />
                        </div>

                        {/* Tag filter */}
                        <div className="flex flex-wrap gap-2">
                            <Button
                                variant={activeTag === "All" ? "default" : "outline"}
                                className={
                                    activeTag === "All"
                                        ? "bg-red-600 text-white hover:bg-red-700"
                                        : "border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                }
                                onClick={() => setActiveTag("All")}
                            >
                                All
                            </Button>

                            {TAGS.map((t) => (
                                <Button
                                    key={t}
                                    variant={activeTag === t ? "default" : "outline"}
                                    className={
                                        activeTag === t
                                            ? "bg-red-600 text-white hover:bg-red-700"
                                            : "border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                    }
                                    onClick={() => setActiveTag(t)}
                                >
                                    {t}
                                </Button>
                            ))}
                        </div>

                        {/* Sort */}
                        <div className="flex gap-2">
                            <Button
                                variant={sort === "latest" ? "default" : "outline"}
                                className={
                                    sort === "latest"
                                        ? "bg-black text-white hover:bg-black/90"
                                        : "border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                }
                                onClick={() => setSort("latest")}
                            >
                                Latest
                            </Button>
                            <Button
                                variant={sort === "title" ? "default" : "outline"}
                                className={
                                    sort === "title"
                                        ? "bg-black text-white hover:bg-black/90"
                                        : "border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                }
                                onClick={() => setSort("title")}
                            >
                                A–Z
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Results */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((p) => (
                        <Card
                            key={p.slug}
                            className="group relative p-7 border border-black/10 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-lg font-semibold text-black group-hover:text-red-600 transition-colors">
                                    {p.title}
                                </h3>
                                <Badge className="bg-red-50 text-red-700 border border-red-100">
                                    {p.tag}
                                </Badge>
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

                {/* Empty state */}
                {filtered.length === 0 && (
                    <div className="mt-10 text-center">
                        <p className="text-black/60">No projects found. Try another keyword or filter.</p>
                    </div>
                )}
            </Container>
        </section>
    )
}