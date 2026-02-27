import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function ConsultingCTA() {
    return (
        <section>
            <Container>
                <Card className="relative overflow-hidden p-8 md:p-12 border border-black/10 bg-white shadow-sm">

                    {/* Subtle accent background */}
                    <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-red-500/5 blur-3xl" />

                    <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

                        {/* Text Content */}
                        <div className="max-w-xl">
                            <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight text-black">
                                Need <span className="text-red-600">Expert Consulting?</span>
                            </h3>

                            <p className="mt-4 text-black/60 text-base leading-relaxed">
                                Architecture review, SaaS multi-tenant setup, performance optimization,
                                API & payment gateway integration, and system scaling support.
                                <br />
                                Get clear direction, solid structure, and long-term stability.
                            </p>

                            {/* Small feature tags */}
                            <div className="mt-6 flex flex-wrap gap-3">
                                <span className="text-xs font-semibold rounded-full border border-black/10 bg-white px-4 py-2 text-black/70">
                                    System Architecture
                                </span>
                                <span className="text-xs font-semibold rounded-full border border-black/10 bg-white px-4 py-2 text-black/70">
                                    Performance Optimization
                                </span>
                                <span className="text-xs font-semibold rounded-full border border-black/10 bg-white px-4 py-2 text-black/70">
                                    24/7 Technical Support
                                </span>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                            <Button
                                asChild
                                className="bg-red-600 text-white hover:bg-red-700 px-6 py-2 text-base"
                            >
                                <Link to="/consulting">Book a Call</Link>
                            </Button>

                            <Button
                                asChild
                                variant="outline"
                                className="border-black/20 text-black hover:border-red-600 hover:text-red-600 px-6 py-2 text-base"
                            >
                                <Link to="/consulting">See Packages</Link>
                            </Button>
                        </div>

                    </div>

                </Card>
            </Container>
        </section>
    )
}