import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const services = [
    {
        title: "SaaS Web Application Development",
        desc: "Multi-tenant SaaS systems with subscription billing, roles, permissions and scalable architecture."
    },
    {
        title: "E-commerce Platform Development",
        desc: "Complete online store with inventory, payment gateway, order management and reporting."
    },
    {
        title: "POS & Inventory Systems",
        desc: "Retail POS, pharmacy systems, stock tracking, invoice printing and sales analytics."
    },
    {
        title: "Laravel API Development",
        desc: "Secure REST APIs with authentication, rate limiting and scalable backend architecture."
    },
    {
        title: "Admin Dashboard Development",
        desc: "Modern admin panels using Tailwind CSS/Bootstrap 5, analytics dashboard and role-based access."
    },
    {
        title: "Payment Gateway Integration",
        desc: "bKash, Stripe, SSLCommerz, PayPal, M-Pesa integration with secure transaction handling."
    },
    {
        title: "Courier API Integration",
        desc: "Pathao, Redx, Steadfast shipping API integration with tracking & webhook support."
    },
    {
        title: "Custom Business Software",
        desc: "Tailor-made ERP, CRM, school management, loan system and enterprise tools."
    },
    {
        title: "Frontend UI Development",
        desc: "Modern UI with Vue, Tailwind CSS, Bootstrap 5 and responsive design."
    },
    {
        title: "System Optimization & Maintenance",
        desc: "Performance tuning, bug fixing, refactoring and long-term 24/7 technical support."
    }
]

export default function ServicesPage() {
    return (
        <section className="py-16">
            <Container>

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <h1 className="text-4xl font-extrabold tracking-tight text-black">
                        Professional <span className="text-red-600">Services</span>
                    </h1>
                    <p className="mt-4 text-black/60 text-lg">
                        We build scalable, secure and high-performance web applications
                        for startups, businesses and enterprises.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <Card
                            key={index}
                            className="group relative p-8 border border-black/10 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        >
                            {/* Icon */}
                            <div className="mb-6 inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-red-50 border border-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white transition">
                                <svg viewBox="0 0 24 24" className="h-6 w-6">
                                    <path
                                        fill="currentColor"
                                        d="M3 3h18v4H3V3Zm0 7h18v11H3V10Zm4 3v5h2v-5H7Z"
                                    />
                                </svg>
                            </div>

                            <h3 className="text-lg font-semibold text-black group-hover:text-red-600 transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-sm text-black/65 mt-3 leading-relaxed">
                                {service.desc}
                            </p>


                        </Card>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-20 text-center bg-white border border-black/10 rounded-2xl p-10 shadow-sm">
                    <h2 className="text-2xl font-bold text-black">
                        Have a Project in Mind?
                    </h2>
                    <p className="text-black/60 mt-3 max-w-xl mx-auto">
                        Let’s discuss your idea and build something powerful together.
                        Fast response, clear pricing and professional execution.
                    </p>

                    <div className="mt-6 flex justify-center gap-4">
                        <Button className="bg-red-600 text-white hover:bg-red-700">
                            Get Free Consultation
                        </Button>

                        <Button
                            variant="outline"
                            className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                        >
                            Contact Us
                        </Button>
                    </div>
                </div>

            </Container>
        </section>
    )
}