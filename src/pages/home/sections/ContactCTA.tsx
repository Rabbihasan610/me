import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function ContactCTA() {
    return (
        <section>
            <Container>
                <Card className="relative overflow-hidden p-8 md:p-12 border border-black/10 bg-white shadow-sm">

                    {/* subtle red glow */}
                    <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-red-500/5 blur-3xl" />

                    <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

                        {/* Text */}
                        <div className="max-w-xl">
                            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-black">
                                Let’s <span className="text-red-600">Build Something</span> Together
                            </h3>

                            <p className="text-black/60 mt-4 text-base leading-relaxed">
                                Send your requirements — I will provide full plan, timeline,
                                cost breakdown and execution strategy.
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">

                            <Button
                                asChild
                                className="bg-red-600 text-white hover:bg-red-700 px-6 py-3"
                            >
                                <Link to="/contact">
                                    Contact Us
                                </Link>
                            </Button>

                            <Button
                                asChild
                                variant="outline"
                                className="border-black/20 text-black hover:border-red-600 hover:text-red-600 px-6 py-3"
                            >
                                <Link to="/contact">
                                    Get a Quote
                                </Link>
                            </Button>

                        </div>
                    </div>


                </Card>
            </Container>
        </section>
    )
}