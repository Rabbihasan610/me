import { Link, useParams } from "react-router-dom"
import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { projects } from "@/data/projects"

export default function ProjectDetailsPage() {
    const { slug } = useParams()

    const project = projects.find((p) => p.slug === slug)

    if (!project) {
        return (
            <section className="py-14">
                <Container>
                    <Card className="p-10 border border-black/10 text-center">
                        <h1 className="text-2xl font-bold text-black">Project not found</h1>
                        <p className="mt-2 text-black/60">
                            The project you’re looking for doesn’t exist or the URL is wrong.
                        </p>
                        <div className="mt-6">
                            <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                                <Link to="/projects">Back to Projects</Link>
                            </Button>
                        </div>
                    </Card>
                </Container>
            </section>
        )
    }

    return (
        <section className="py-14">
            <Container>
                {/* Top */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Badge className="bg-red-50 text-red-700 border border-red-100">{project.tag}</Badge>
                            <span className="text-sm text-black/50">•</span>
                            <Link to="/projects" className="text-sm text-black/60 hover:text-red-600">
                                Back to projects
                            </Link>
                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight text-black">
                            {project.title}
                        </h1>
                        <p className="mt-3 text-black/60 text-base max-w-2xl">{project.overview}</p>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {project.stack.map((s) => (
                                <span
                                    key={s}
                                    className="text-xs font-semibold rounded-full border border-black/10 bg-white px-3 py-1 text-black/70"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* CTA box */}
                    <Card className="p-6 border border-black/10 shadow-sm w-full lg:max-w-sm">
                        <h3 className="font-semibold text-black">Want this project?</h3>
                        <p className="text-sm text-black/60 mt-2">
                            I can deliver, customize, and support this project for your business.
                        </p>

                        <div className="mt-5 flex flex-col gap-3">
                            <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                                <Link to="/contact">Request a Quote</Link>
                            </Button>

                            <Button
                                asChild
                                variant="outline"
                                className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                            >
                                <Link to="/consulting">Book Consulting</Link>
                            </Button>

                            {project.links?.live && (
                                <Button asChild variant="secondary" className="bg-black/5 text-black hover:bg-black/10">
                                    <a href={project.links.live} target="_blank" rel="noreferrer">
                                        Live Preview
                                    </a>
                                </Button>
                            )}
                        </div>
                    </Card>
                </div>

                {/* Details */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card className="p-7 border border-black/10 lg:col-span-2">
                        <h2 className="text-xl font-bold text-black">Key Features</h2>
                        <ul className="mt-4 space-y-3">
                            {project.features.map((f) => (
                                <li key={f} className="flex gap-3">
                                    <span className="mt-2 h-2 w-2 rounded-full bg-red-600" />
                                    <span className="text-black/70">{f}</span>
                                </li>
                            ))}
                        </ul>
                    </Card>

                    <Card className="p-7 border border-black/10">
                        <h2 className="text-xl font-bold text-black">Quick Info</h2>
                        <div className="mt-4 space-y-3 text-sm text-black/70">
                            <div className="flex items-center justify-between">
                                <span className="text-black/50">Type</span>
                                <span className="font-semibold text-black">{project.tag}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-black/50">Delivery</span>
                                <span className="font-semibold text-black">Fast</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-black/50">Support</span>
                                <span className="font-semibold text-black">24/7</span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <Button asChild className="w-full bg-red-600 text-white hover:bg-red-700">
                                <Link to="/contact">Contact Now</Link>
                            </Button>
                        </div>
                    </Card>
                </div>
            </Container>
        </section>
    )
}