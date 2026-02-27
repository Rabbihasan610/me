import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Link } from "react-router-dom"

export default function SellCTA() {
    return (
        <section>
            <Container>
                <Card className="relative overflow-hidden p-8 md:p-12 border border-black/10 bg-white shadow-sm">
                    {/* subtle accent */}
                    <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-red-500/5 blur-3xl" />

                    <div className="relative flex flex-col gap-6">
                        <div className="flex flex-wrap gap-2">
                            <Badge className="bg-red-50 text-red-700 border border-red-100">Ready Projects</Badge>
                            <Badge className="bg-black/5 text-black border border-black/10">Contract Based</Badge>
                            <Badge className="bg-black/5 text-black border border-black/10">Custom Build</Badge>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-black">
                                Buy a <span className="text-red-600">Ready Project</span> / Start a Contract
                            </h3>
                            <p className="text-black/60 text-base max-w-2xl leading-relaxed">
                                Get ready-to-deploy systems (POS, SaaS, Admin UI, Reports) or hire us for custom builds.
                                You’ll get clean code, documentation, and long-term support.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button asChild className="bg-red-600 text-white hover:bg-red-700 px-6">
                                <Link to="/sell">Browse Sale Projects</Link>
                            </Button>

                            <Button
                                asChild
                                variant="outline"
                                className="border-black/20 text-black hover:border-red-600 hover:text-red-600 px-6"
                            >
                                <Link to="/contact">Start Contract</Link>
                            </Button>
                        </div>
                    </div>
                </Card>
            </Container>
        </section>
    )
}