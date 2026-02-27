import { Link, useParams } from "react-router-dom"
import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { blogPosts } from "@/data/blog"

export default function BlogDetailsPage() {
    const { slug } = useParams()
    const post = blogPosts.find((p) => p.slug === slug)

    if (!post) {
        return (
            <section className="py-14">
                <Container>
                    <Card className="p-10 border border-black/10 text-center">
                        <h1 className="text-2xl font-bold text-black">Post not found</h1>
                        <p className="mt-2 text-black/60">The post URL may be wrong.</p>
                        <div className="mt-6">
                            <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                                <Link to="/blog">Back to Blog</Link>
                            </Button>
                        </div>
                    </Card>
                </Container>
            </section>
        )
    }

    const related = blogPosts
        .filter((p) => p.slug !== post.slug)
        .filter((p) => p.tags.some((t) => post.tags.includes(t)))
        .slice(0, 3)

    return (
        <section className="py-12">
            <Container>
                {/* Top nav */}
                <div className="mb-6 flex items-center gap-3 text-sm">
                    <Link to="/blog" className="text-black/60 hover:text-red-600">
                        ← Back to Blog
                    </Link>
                    <span className="text-black/30">•</span>
                    <span className="text-black/50">{post.date}</span>
                </div>

                {/* Hero */}
                <Card className="overflow-hidden border border-black/10 bg-white shadow-sm">
                    <div className="relative h-[280px] md:h-[360px] overflow-hidden">
                        <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-black/25" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                            <div className="flex flex-wrap gap-2 mb-3">
                                {post.tags.map((t) => (
                                    <Badge key={t} className="bg-white/90 text-red-700 border border-red-100">
                                        {t}
                                    </Badge>
                                ))}
                            </div>
                            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
                                {post.title}
                            </h1>
                            <p className="mt-3 text-white/85 max-w-3xl">
                                {post.excerpt}
                            </p>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-10">
                        <div className="prose max-w-none">
                            {post.content.map((para, i) => (
                                <p key={i} className="text-black/75 leading-relaxed mb-5">
                                    {para}
                                </p>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="mt-10 rounded-2xl border border-black/10 bg-black/5 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                                <h3 className="font-bold text-black">Need help implementing this?</h3>
                                <p className="text-sm text-black/60 mt-1">
                                    I can help you with architecture, coding, and deployment.
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                                    <Link to="/contact">Contact</Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                >
                                    <Link to="/consulting">Book Consulting</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Related posts */}
                {related.length > 0 && (
                    <div className="mt-12">
                        <h2 className="text-2xl font-extrabold tracking-tight text-black">
                            Related <span className="text-red-600">Posts</span>
                        </h2>

                        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {related.map((p) => (
                                <Card
                                    key={p.slug}
                                    className="group overflow-hidden border border-black/10 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                                >
                                    <div className="h-44 overflow-hidden">
                                        <img
                                            src={p.image}
                                            alt={p.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <p className="text-xs text-black/50">{p.date}</p>
                                        <h3 className="mt-2 font-semibold text-black group-hover:text-red-600 transition-colors">
                                            {p.title}
                                        </h3>
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="mt-4 w-full border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                        >
                                            <Link to={`/blog/${p.slug}`}>Read →</Link>
                                        </Button>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
            </Container>
        </section>
    )
}