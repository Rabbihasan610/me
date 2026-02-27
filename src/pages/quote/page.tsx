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

export default function GetQuotePage() {
    const toEmail = "mdrabbihasan610@gmail.com"

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [projectType, setProjectType] = useState("SaaS Web App")
    const [budget, setBudget] = useState("Not sure")
    const [deadline, setDeadline] = useState("")
    const [details, setDetails] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)

    function validate() {
        if (!name.trim()) return "Name is required."
        if (!email.trim() || !email.includes("@")) return "Valid email is required."
        if (!details.trim() || details.trim().length < 25) return "Please write at least 25 characters."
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

        const subject = `Quote Request: ${projectType}`
        const bodyText = [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "-"}`,
            `Project Type: ${projectType}`,
            `Budget: ${budget}`,
            `Deadline: ${deadline || "-"}`,
            "",
            "Requirements:",
            details,
        ].join("\n")

        const { mailtoUrl, gmailUrl } = buildMail(toEmail, subject, bodyText)

        window.open(mailtoUrl, "_self")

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
                    <h1 className="text-4xl font-extrabold tracking-tight text-black">
                        Get a <span className="text-red-600">Quote</span>
                    </h1>
                    <p className="mt-2 text-black/60 max-w-2xl">
                        Share your requirements. I’ll reply with timeline + cost breakdown + best tech plan.
                    </p>
                </div>

                <Card className="p-7 border border-black/10 bg-white shadow-sm">
                    {error && (
                        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="mb-4 rounded-xl border border-black/10 bg-black/5 p-4 text-sm text-black/70">
                            {success}
                        </div>
                    )}

                    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-semibold text-black">Name</label>
                            <Input className="mt-2 border-black/20" value={name} onChange={(e) => setName(e.target.value)} />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-black">Email</label>
                            <Input className="mt-2 border-black/20" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-black">Phone (optional)</label>
                            <Input className="mt-2 border-black/20" value={phone} onChange={(e) => setPhone(e.target.value)} />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-black">Project Type</label>
                            <select
                                value={projectType}
                                onChange={(e) => setProjectType(e.target.value)}
                                className="mt-2 w-full h-10 rounded-md border border-black/20 bg-white px-3 text-sm"
                            >
                                <option>SaaS Web App</option>
                                <option>E-commerce</option>
                                <option>POS / Inventory</option>
                                <option>API + Admin Panel</option>
                                <option>Courier/Payment Integration</option>
                                <option>Bug Fix / Optimization</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-black">Budget</label>
                            <select
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                                className="mt-2 w-full h-10 rounded-md border border-black/20 bg-white px-3 text-sm"
                            >
                                <option>Not sure</option>
                                <option>৳10k - ৳30k</option>
                                <option>৳30k - ৳70k</option>
                                <option>৳70k - ৳150k</option>
                                <option>৳150k+</option>
                                <option>$200 - $500</option>
                                <option>$500 - $1500</option>
                                <option>$1500+</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-black">Deadline (optional)</label>
                            <Input
                                className="mt-2 border-black/20"
                                value={deadline}
                                onChange={(e) => setDeadline(e.target.value)}
                                placeholder="e.g. 2 weeks / 15 March"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="text-sm font-semibold text-black">Requirements</label>
                            <Textarea
                                className="mt-2 border-black/20 min-h-[160px]"
                                value={details}
                                onChange={(e) => setDetails(e.target.value)}
                                placeholder="Describe pages/features, modules, login/roles, reports, integrations, etc."
                            />
                        </div>

                        <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">

                            <Button type="submit" className="bg-red-600 text-white hover:bg-red-700">
                                Submit Quote
                            </Button>
                        </div>
                    </form>
                </Card>
            </Container>
        </section>
    )
}