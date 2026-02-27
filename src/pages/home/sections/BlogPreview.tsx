import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

const posts = [
    {
        title: "Multi-tenant SaaS Structure in Laravel",
        date: "Feb 2026",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
        slug: "multi-tenant-saas-laravel"
    },
    {
        title: "React + shadcn UI Best Folder Structure",
        date: "Feb 2026",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
        slug: "react-shadcn-folder-structure"
    },
    {
        title: "POS Report PDF Design Tips",
        date: "Feb 2026",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
        slug: "pos-report-pdf-design"
    },
]

export default function BlogPreview() {
    return (
        <section>
            <Container>
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-black">
                            Latest <span className="text-red-600">Blog</span>
                        </h2>
                        <p className="text-black/60 mt-2 text-base">
                            Articles, tutorials & development notes
                        </p>
                    </div>

                    <Button
                        asChild
                        variant="outline"
                        className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                    >
                        <Link to="/blog">All Posts</Link>
                    </Button>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <Card
                            key={post.slug}
                            className="group overflow-hidden border border-black/10 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        >
                            {/* Image */}
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition" />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <p className="text-xs text-black/50 font-medium">{post.date}</p>

                                <h3 className="font-semibold text-lg mt-2 text-black group-hover:text-red-600 transition-colors">
                                    {post.title}
                                </h3>

                                <Button
                                    asChild
                                    variant="outline"
                                    className="mt-5 w-full border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                >
                                    <Link to={`/blog/${post.slug}`}>
                                        Read Article →
                                    </Link>
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </Container>
        </section>
    )
}