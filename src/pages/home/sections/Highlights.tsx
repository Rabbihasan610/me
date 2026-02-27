import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"

const items = [
    {
        title: "3+ Years Experience",
        desc: "Vue • Tailwind • Bootstrap 5 • Laravel • SaaS",
        icon: (
            <svg viewBox="0 0 24 24" className="h-10 w-10">
                <path
                    fill="currentColor"
                    d="M12 2a7 7 0 0 0-7 7v2a5 5 0 0 0 5 5h1v4h2v-4h1a5 5 0 0 0 5-5V9a7 7 0 0 0-7-7Zm5 9a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3V9a5 5 0 0 1 10 0v2Z"
                />
            </svg>
        ),
    },
    {
        title: "Fast Delivery",
        desc: "Clean UI + maintainable code + quick iterations.",
        icon: (
            <svg viewBox="0 0 24 24" className="h-10 w-10">
                <path
                    fill="currentColor"
                    d="M13 5h-2v6l5 3 1-1.73-4-2.27V5Zm-1-3a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8a8 8 0 0 1-8 8Z"
                />
            </svg>
        ),
    },
    {
        title: "24/7 Customer Support",
        desc: "Support, bug fixes, updates—whenever you need help.",
        icon: (
            <svg viewBox="0 0 24 24" className="h-10 w-10">
                <path
                    fill="currentColor"
                    d="M12 3a8 8 0 0 0-8 8v3a3 3 0 0 0 3 3h1v-6H7a5 5 0 0 1 10 0h-1v6h1a3 3 0 0 0 3-3v-3a8 8 0 0 0-8-8Zm-1 18h2v-2h-2v2Z"
                />
            </svg>
        ),
    },
]

export default function Highlights() {
    return (
        <Container>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((x) => (
                    <Card
                        key={x.title}
                        className="group p-5 border border-black/10 bg-white shadow-sm hover:shadow-md transition-all duration-300"
                    >
                        <div className="flex items-start gap-3">
                            <div className="mt-0.5 inline-flex h-16 w-16 items-center justify-center text-red-600">
                                {x.icon}
                            </div>

                            <div className="min-w-0">
                                <h3 className="font-semibold text-black group-hover:text-red-600 transition-colors">
                                    {x.title}
                                </h3>
                                <p className="text-sm text-black/65 mt-2 leading-relaxed">{x.desc}</p>
                            </div>
                        </div>

                        {/* subtle bottom accent */}
                        <div className="mt-4 h-[2px] w-0 bg-red-500/70 rounded-full transition-all duration-300 group-hover:w-16" />
                    </Card>
                ))}
            </div>
        </Container>
    )
}