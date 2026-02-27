import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { blogPosts } from "@/data/blog"

export default function BlogPage() {
    const [query, setQuery] = useState("")
    const [activeTag, setActiveTag] = useState<string>("All")

    const allTags = useMemo(() => {
        const s = new Set<string>()
        blogPosts.forEach((p) => p.tags.forEach((t) => s.add(t)))
        return ["All", ...Array.from(s)]
    }, [])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        return blogPosts.filter((p) => {
            const matchTag = activeTag === "All" ? true : p.tags.includes(activeTag)
            const hay = (p.title + " " + p.excerpt + " " + p.tags.join(" ")).toLowerCase()
            const matchQuery = q ? hay.includes(q) : true
            return matchTag && matchQuery
        })
    }, [query, activeTag])

    return (
        <section className="py-14">
            <Container>
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-4xl font-extrabold tracking-tight text-black">
                        Blog <span className="text-red-600">Articles</span>
                    </h1>
                    <p className="mt-2 text-black/60 max-w-2xl">
                        Tutorials, notes, and practical tips on React, Laravel, SaaS, and product building.
                    </p>
                </div>

                {/* Controls */}
                <Card className="p-5 border border-black/10 shadow-sm">
                    <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
                        <Input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search posts… (Laravel, React, PDF)"
                            className="border-black/20"
                        />

                        <div className="flex flex-wrap gap-2">
                            {allTags.map((t) => (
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
                    </div>
                </Card>

                {/* Posts */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((p) => (
                        <Card
                            asChild
                            key={p.slug}
                            
                            className="group overflow-hidden border border-black/10 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={p.image}
                                    alt={p.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition" />
                            </div>

                            <div className="p-6">
                                <p className="text-xs text-black/50 font-medium">{p.date}</p>

                                <h3 className="font-semibold text-lg mt-2 text-black group-hover:text-red-600 transition-colors">
                                    {p.title}
                                </h3>

                                <p className="mt-2 text-sm text-black/65 leading-relaxed line-clamp-3">
                                    {p.excerpt}
                                </p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {p.tags.slice(0, 3).map((t) => (
                                        <Badge key={t} className="bg-red-50 text-red-700 border border-red-100">
                                            {t}
                                        </Badge>
                                    ))}
                                </div>

                                <Button
                                    asChild
                                    variant="outline"
                                    className="mt-5 w-full border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                >
                                    <Link to={`/blog/${p.slug}`}>Read Article →</Link>
                                </Button>
                            </div>

                        </Card>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="mt-10 text-center text-black/60">
                        No posts found. Try another search keyword.
                    </div>
                )}
            </Container>
        </section>
    )
}