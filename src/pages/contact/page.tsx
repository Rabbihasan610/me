import { useState } from "react"
import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

function buildMail(to: string, subject: string, body: string) {
    const mailtoUrl =
        `mailto:${encodeURIComponent(to)}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`

    const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(to)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`

    return { mailtoUrl, gmailUrl }
}

export default function ContactPage() {
    const toEmail = "mdrabbihasan610@gmail.com"

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [subject, setSubject] = useState("Project Inquiry")
    const [message, setMessage] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)

    function validate() {
        if (!name.trim()) return "Name is required."
        if (!email.trim() || !email.includes("@")) return "Valid email is required."
        if (!message.trim() || message.trim().length < 20) return "Please write at least 20 characters."
        return null
    }

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError(null)
        setSuccess(null)

        const v = validate()
        if (v) {
            setError(v)
            return
        }

        const bodyText = [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "-"}`,
            `Subject: ${subject}`,
            "",
            "Message:",
            message,
        ].join("\n")

        const { mailtoUrl, gmailUrl } = buildMail(
            toEmail,
            `Contact: ${subject}`,
            bodyText
        )

        // Try open default mail app
        window.open(mailtoUrl, "_self")

        // Fallback: copy + open Gmail compose
        setTimeout(async () => {
            try {
                await navigator.clipboard.writeText(bodyText)
                setSuccess("Details copied ✅ If mail app doesn’t open, Gmail compose opened in new tab.")
            } catch {
                setSuccess("If mail app doesn’t open, Gmail compose opened. Copy/paste your message there.")
            }
            window.open(gmailUrl, "_blank")
        }, 300)
    }

    return (
        <section className="py-14">
            <Container>
                {/* Header */}
                <div className="mb-10">
                    <h3 className="text-3xl font-extrabold tracking-tight text-black">
                        Contact <span className="text-red-600">Us</span>
                    </h3>
                    <p className="mt-2 text-black/60 max-w-2xl">
                        Tell me what you want to build. I respond fast and provide 24/7 technical support for active clients.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form */}
                    <Card className="p-7 border border-black/10 lg:col-span-2">
                        <h2 className="text-2xl font-bold text-black">Send a Message</h2>
                        <p className="mt-2 text-black/60">
                            Share your requirements. I’ll reply with plan + cost estimate.
                        </p>

                        {error && (
                            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="mt-4 rounded-xl border border-black/10 bg-black/5 p-4 text-sm text-black/70">
                                {success}
                            </div>
                        )}

                        <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-semibold text-black">Name</label>
                                <Input
                                    className="mt-2 border-black/20"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-black">Email</label>
                                <Input
                                    className="mt-2 border-black/20"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@email.com"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-black">Phone (optional)</label>
                                <Input
                                    className="mt-2 border-black/20"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="+880..."
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-black">Subject</label>
                                <select
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    className="mt-2 w-full h-10 rounded-md border border-black/20 bg-white px-3 text-sm"
                                >
                                    <option>Project Inquiry</option>
                                    <option>Buy Ready Project</option>
                                    <option>Consulting</option>
                                    <option>Bug Fix / Support</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="text-sm font-semibold text-black">Message</label>
                                <Textarea
                                    className="mt-2 border-black/20 min-h-[160px]"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Describe your project. (tech stack, pages/features, deadline, budget range)"
                                />
                            </div>

                            <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                                <p className="text-sm text-black/60">
                                    Response time: <span className="font-semibold text-black">fast</span>
                                </p>

                                <Button className="bg-red-600 text-white hover:bg-red-700" type="submit">
                                    Send Message
                                </Button>
                            </div>
                        </form>
                    </Card>

                    {/* Side info */}
                    <div className="space-y-6">
                        <Card className="p-6 border border-black/10">
                            <h3 className="text-lg font-bold text-black">Direct Contact</h3>
                            <div className="mt-4 space-y-3 text-sm text-black/70">
                                <div className="flex items-center justify-between">
                                    <span className="text-black/50">Email</span>
                                    <a className="font-semibold text-red-600 hover:underline" href={`mailto:${toEmail}`}>
                                        {toEmail}
                                    </a>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-black/50">WhatsApp</span>
                                    <a
                                        className="font-semibold text-red-600 hover:underline"
                                        href="https://wa.me/8801710528972"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Chat Now
                                    </a>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-black/50">Support</span>
                                    <span className="font-semibold text-black">24/7 (Active Clients)</span>
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6 border border-black/10">
                            <h3 className="text-lg font-bold text-black">What I can help with</h3>
                            <ul className="mt-4 space-y-2 text-sm text-black/70">
                                <li>• SaaS / Multi-tenant setup</li>
                                <li>• E-commerce / POS</li>
                                <li>• API + Admin dashboards</li>
                                <li>• Courier/Payment integrations</li>
                                <li>• Bug fixes & optimization</li>
                            </ul>
                        </Card>

                        <Card className="p-6 border border-black/10">
                            <h3 className="text-lg font-bold text-black">Quick FAQ</h3>
                            <div className="mt-4 space-y-3 text-sm text-black/70">
                                <div>
                                    <p className="font-semibold text-black">How fast do you reply?</p>
                                    <p className="text-black/60">Usually within a short time during working hours.</p>
                                </div>
                                <div>
                                    <p className="font-semibold text-black">Do you support after delivery?</p>
                                    <p className="text-black/60">Yes, support & maintenance available (24/7 for active clients).</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </Container>
        </section>
    )
}