import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

const services = [
    {
        title: "SaaS Web Applications",
        desc: "Multi-tenant architecture, role management, subscriptions & scalable infrastructure.",
        icon: (
            <svg viewBox="0 0 24 24" className="h-6 w-6">
                <path
                    fill="currentColor"
                    d="M3 5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4H3V5Zm0 6h18v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8Zm4 2v2h4v-2H7Z"
                />
            </svg>
        ),
    },
    {
        title: "E-commerce & POS",
        desc: "Inventory control, order management, invoices, real-time reporting & payment integration.",
        icon: (
            <svg viewBox="0 0 24 24" className="h-6 w-6">
                <path
                    fill="currentColor"
                    d="M7 4h-2l-1 2H1v2h2l3.6 7.59-1.35 2.45A2 2 0 0 0 7 22h12v-2H7.42a.25.25 0 0 1-.22-.37L8.1 18h7.45a2 2 0 0 0 1.8-1.11l3.58-7.16A1 1 0 0 0 20 8H6.21l-.94-2Zm3 15a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm6 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z"
                />
            </svg>
        ),
    },
    {
        title: "API & Admin Dashboard",
        desc: "Secure REST APIs, Laravel backend, Filament admin panels & system automation.",
        icon: (
            <svg viewBox="0 0 24 24" className="h-6 w-6">
                <path
                    fill="currentColor"
                    d="M3 13h8V3H3v10Zm10 8h8V11h-8v10Zm0-18v6h8V3h-8ZM3 21h8v-6H3v6Z"
                />
            </svg>
        ),
    },
]

export default function ServicesPreview() {
    return (
        <section>
            <Container>
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <h3 className="text-2xl font-extrabold tracking-tight text-black">
                            Our <span className="text-red-600">Services</span>
                        </h3>
                        <p className="text-black/60 mt-2 text-base">
                            High-performance web solutions tailored for modern businesses.
                        </p>
                    </div>

                    <Button asChild variant="outline"
                        className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                    >
                        <Link to="/services">View All Services</Link>
                    </Button>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((s) => (
                        <Card
                            key={s.title}
                            className="group relative p-8 border border-black/10 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        >
                            {/* Icon */}
                            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-red-50 border border-red-100 text-red-600 mb-6 transition group-hover:bg-red-600 group-hover:text-white">
                                {s.icon}
                            </div>

                            <h3 className="text-lg font-semibold text-black group-hover:text-red-600 transition-colors">
                                {s.title}
                            </h3>

                            <p className="text-sm text-black/65 mt-3 leading-relaxed">
                                {s.desc}
                            </p>


                        </Card>
                    ))}
                </div>
            </Container>
        </section>
    )
}