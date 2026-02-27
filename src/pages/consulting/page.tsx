import { useEffect, useMemo, useState } from "react"
import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type PackageKey = "starter" | "pro" | "team"

const PACKAGES = [
    {
        key: "starter" as const,
        title: "Starter Audit",
        price: "৳1,000 / 30 min",
        for: "Quick guidance",
        points: [
            "Problem diagnosis + best solution direction",
            "Architecture suggestions (basic)",
            "Next steps checklist",
            "Call summary notes",
        ],
    },
    {
        key: "pro" as const,
        title: "Pro Consulting",
        price: "৳2,000 / 60 min",
        for: "Serious planning",
        points: [
            "System architecture review",
            "Performance + security review",
            "SaaS multi-tenant roadmap",
            "API/payment gateway guidance",
            "Action plan + priority list",
        ],
    },
    {
        key: "team" as const,
        title: "Team Session",
        price: "৳5,000 / 2 hours",
        for: "Team + roadmap",
        points: [
            "Team-level architecture session",
            "Database + code structure review",
            "Deployment & scaling suggestions",
            "Milestone plan + timeline",
            "Follow-up Q/A (short)",
        ],
    },
]

function scrollToId(id: string) {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export default function ConsultingPage() {
    const [selected, setSelected] = useState<PackageKey>("pro")
    const selectedPackage = useMemo(
        () => PACKAGES.find((p) => p.key === selected) ?? PACKAGES[1],
        [selected]
    )

    // booking form
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [topic, setTopic] = useState("")
    const [details, setDetails] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)

    // Optional: if user comes with hash like /consulting#packages
    useEffect(() => {
        const hash = window.location.hash?.replace("#", "")
        if (hash) setTimeout(() => scrollToId(hash), 50)
    }, [])

    function validate() {
        if (!name.trim()) return "Name is required."
        if (!email.trim() || !email.includes("@")) return "Valid email is required."
        if (!topic.trim()) return "Please select a topic."
        if (!details.trim() || details.trim().length < 20) return "Please write at least 20 characters in details."
        return null
    }

    function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError(null)
        setSuccess(null)

        const v = validate()
        if (v) {
            setError(v)
            return
        }

        const to = "mdrabbihasan610@gmail.com"
        const subject = `Consulting Booking: ${selectedPackage.title}`

        const bodyText = [
            `Package: ${selectedPackage.title} (${selectedPackage.price})`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "-"}`,
            `Topic: ${topic}`,
            "",
            "Details:",
            details,
        ].join("\n")

        const mailtoUrl =
            `mailto:${encodeURIComponent(to)}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(bodyText)}`

        const win = window.open(mailtoUrl, "_self")

        setTimeout(async () => {
            try {
                await navigator.clipboard.writeText(bodyText)
                setSuccess("Email app opening... If it doesn't open, details have been copied to clipboard. Paste and send to " + to)
            } catch {
                setSuccess("Email app opening... If it doesn't open, please copy the details below and send to " + to)
            }

            const gmailUrl =
                `https://mail.google.com/mail/?view=cm&fs=1` +
                `&to=${encodeURIComponent(to)}` +
                `&su=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(bodyText)}`

            window.open(gmailUrl, "_blank")
        }, 300)

        return win
    }

    return (
        <section className="py-14">
            <Container>
                {/* HERO */}
                <Card className="p-8 md:p-12 border border-black/10 bg-white shadow-sm">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                        <div className="max-w-2xl">
                            <h3 className="text-3xl md:text-3xl font-extrabold tracking-tight text-black">
                                Consulting <span className="text-red-600">Services</span>
                            </h3>
                            <p className="mt-4 text-black/60 text-lg leading-relaxed">
                                SaaS multi-tenant structure, Laravel API, performance optimization, payment gateways,
                                deployment strategy— <span className="text-red-600">we have you covered</span>।
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <Button
                                    className="bg-red-600 text-white hover:bg-red-700"
                                    onClick={() => scrollToId("book")}
                                >
                                    Book a Call
                                </Button>

                                <Button
                                    variant="outline"
                                    className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                    onClick={() => scrollToId("packages")}
                                >
                                    See Packages
                                </Button>
                            </div>
                        </div>

                        {/* Quick trust box */}
                        <Card className="p-6 border border-black/10 w-full lg:max-w-sm">
                            <h3 className="font-semibold text-black">What you’ll get</h3>
                            <ul className="mt-3 space-y-2 text-sm text-black/70">
                                <li>• Clear architecture direction</li>
                                <li>• Step-by-step plan + priorities</li>
                                <li>• Security/performance suggestions</li>
                                <li>• Follow-up notes after call</li>
                            </ul>
                            <div className="mt-5">
                                <Button
                                    className="w-full bg-red-600 text-white hover:bg-red-700"
                                    onClick={() => scrollToId("book")}
                                >
                                    Start Booking
                                </Button>
                            </div>
                        </Card>
                    </div>
                </Card>

                {/* PACKAGES */}
                <div id="packages" className="mt-12 scroll-mt-24">
                    <div className="flex items-end justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl font-extrabold tracking-tight text-black">
                                Packages <span className="text-red-600">Pricing</span>
                            </h2>
                            <p className="text-black/60 mt-2">
                                Choose a package that fits your needs.
                            </p>
                        </div>
                        <Button
                            variant="outline"
                            className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                            onClick={() => scrollToId("book")}
                        >
                            Book Now
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {PACKAGES.map((p) => {
                            const active = p.key === selected
                            return (
                                <Card
                                    key={p.key}
                                    className={[
                                        "p-7 border bg-white shadow-sm transition-all duration-300 cursor-pointer",
                                        active ? "border-red-200 shadow-md" : "border-black/10 hover:shadow-lg hover:-translate-y-1",
                                    ].join(" ")}
                                    onClick={() => setSelected(p.key)}
                                    role="button"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-semibold text-black">
                                                {p.title}
                                            </h3>
                                            <p className="text-sm text-black/60 mt-1">{p.for}</p>
                                        </div>
                                        <span className={active ? "text-xs font-semibold text-red-700 bg-red-50 border border-red-100 px-3 py-1 rounded-full" : "text-xs font-semibold text-black/60 bg-black/5 border border-black/10 px-3 py-1 rounded-full"}>
                                            {active ? "Selected" : "Select"}
                                        </span>
                                    </div>

                                    <div className="mt-5">
                                        <p className="text-2xl font-extrabold text-black">{p.price}</p>
                                    </div>

                                    <ul className="mt-5 space-y-2 text-sm text-black/70">
                                        {p.points.map((x) => (
                                            <li key={x} className="flex gap-3">
                                                <span className="mt-2 h-2 w-2 rounded-full bg-red-600" />
                                                <span>{x}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-6">
                                        <Button
                                            className={active ? "w-full bg-red-600 text-white hover:bg-red-700" : "w-full bg-black/5 text-black hover:bg-black/10"}
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                setSelected(p.key)
                                                scrollToId("book")
                                            }}
                                        >
                                            {active ? "Continue to Booking" : "Choose & Book"}
                                        </Button>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </div>

                {/* BOOKING FORM */}
                <div id="book" className="mt-12 scroll-mt-24">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <Card className="p-7 border border-black/10 lg:col-span-2">
                            <h2 className="text-2xl font-bold text-black">Book a Call</h2>
                            <p className="text-black/60 mt-2">
                                Fill the form. I’ll confirm schedule & next steps quickly.
                            </p>

                            {error && (
                                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                    {error}
                                </div>
                            )}
                            {success && (
                                <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                                    {success}
                                </div>
                            )}

                            <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-1">
                                    <label className="text-sm font-semibold text-black">Your Name</label>
                                    <Input className="mt-2 border-black/20" value={name} onChange={(e) => setName(e.target.value)} />
                                </div>

                                <div className="md:col-span-1">
                                    <label className="text-sm font-semibold text-black">Email</label>
                                    <Input className="mt-2 border-black/20" value={email} onChange={(e) => setEmail(e.target.value)} />
                                </div>

                                <div className="md:col-span-1">
                                    <label className="text-sm font-semibold text-black">Phone (optional)</label>
                                    <Input className="mt-2 border-black/20" value={phone} onChange={(e) => setPhone(e.target.value)} />
                                </div>

                                <div className="md:col-span-1">
                                    <label className="text-sm font-semibold text-black">Topic</label>
                                    <select
                                        className="mt-2 w-full h-10 rounded-md border border-black/20 bg-white px-3 text-sm"
                                        value={topic}
                                        onChange={(e) => setTopic(e.target.value)}
                                    >
                                        <option value="">Select a topic</option>
                                        <option value="SaaS Multi-tenant Setup">SaaS Multi-tenant Setup</option>
                                        <option value="Laravel API & Security">Laravel API & Security</option>
                                        <option value="Performance Optimization">Performance Optimization</option>
                                        <option value="Payment Gateway Integration">Payment Gateway Integration</option>
                                        <option value="Project Planning & Roadmap">Project Planning & Roadmap</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="text-sm font-semibold text-black">Details</label>
                                    <Textarea
                                        className="mt-2 border-black/20 min-h-[140px]"
                                        placeholder="Describe your project/problem. (e.g. current stack, issue, what you want to build)"
                                        value={details}
                                        onChange={(e) => setDetails(e.target.value)}
                                    />
                                </div>

                                <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                                    <div className="text-sm text-black/60">
                                        Selected package:{" "}
                                        <span className="font-semibold text-black">{selectedPackage.title}</span>{" "}
                                        <span className="text-black/40">({selectedPackage.price})</span>
                                    </div>

                                    <Button className="bg-red-600 text-white hover:bg-red-700" type="submit">
                                        Submit Booking
                                    </Button>
                                </div>
                            </form>
                        </Card>

                        {/* Side summary */}
                        <Card className="p-7 border border-black/10">
                            <h3 className="text-lg font-bold text-black">Selected Package</h3>
                            <p className="mt-2 text-black/60">{selectedPackage.title}</p>
                            <p className="mt-3 text-2xl font-extrabold text-black">{selectedPackage.price}</p>

                            <ul className="mt-5 space-y-2 text-sm text-black/70">
                                {selectedPackage.points.map((x) => (
                                    <li key={x} className="flex gap-3">
                                        <span className="mt-2 h-2 w-2 rounded-full bg-red-600" />
                                        <span>{x}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-6">
                                <Button
                                    variant="outline"
                                    className="w-full border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                    onClick={() => scrollToId("packages")}
                                >
                                    Change Package
                                </Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </Container>
        </section>
    )
}