import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import Container from "@/components/layout/Container"
import { Link, NavLink } from "react-router-dom"

export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            {/* Subtle SVG background (FREE inline) */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <svg className="absolute -top-24 -left-24 h-[520px] w-[520px] opacity-[0.12]" viewBox="0 0 200 200">
                    <defs>
                        <radialGradient id="rg1" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#ef4444" />
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <circle cx="100" cy="100" r="100" fill="url(#rg1)" />
                </svg>

                <svg className="absolute -bottom-28 -right-28 h-[560px] w-[560px] opacity-[0.10]" viewBox="0 0 200 200">
                    <defs>
                        <radialGradient id="rg2" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#111827" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <circle cx="100" cy="100" r="100" fill="url(#rg2)" />
                </svg>

                {/* Dotted pattern */}
                <svg className="absolute left-1/2 top-10 -translate-x-1/2 opacity-[0.06]" width="900" height="260" viewBox="0 0 900 260">
                    <defs>
                        <pattern id="dots" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="2" fill="#111827" />
                        </pattern>
                    </defs>
                    <rect width="900" height="260" fill="url(#dots)" />
                </svg>
            </div>

            <Container>
                <Card className="relative p-6 md:p-10 border-black/10 shadow-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        {/* Left: Content */}
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-wrap gap-2">
                                <Badge className="bg-white text-black-700 border border-black-100">Web Developer</Badge>
                                <Badge className="bg-white text-black-700 border border-black-100">Freelancer</Badge>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-black">
                                    Rabbi Hasan <span className="text-red-600">—</span> Building modern web products
                                </h3>

                                <p className="text-base md:text-lg text-black/70 max-w-xl leading-relaxed">
                                    I build <span className="font-semibold text-black">fast, modern</span> web apps using{" "}
                                    <span className="font-semibold text-black">Vue + Bootstrap 5 + Tailwind</span> and{" "}
                                    <span className="font-semibold text-black">Laravel</span>.
                                    <br />
                                    Need a website, SaaS, POS, admin panel, or API integration?
                                    <span className="text-red-600 font-semibold"> Let’s work together.</span>
                                </p>

                                {/* mini stats */}
                                <div className="flex flex-wrap gap-3 pt-2">
                                    <div className="rounded-xl border border-black/10 bg-white px-4 py-2">
                                        <p className="text-xs text-black/50">Experience</p>
                                        <p className="font-semibold text-black">3+ Years</p>
                                    </div>
                                    <div className="rounded-xl border border-black/10 bg-white px-4 py-2">
                                        <p className="text-xs text-black/50">Stack</p>
                                        <p className="font-semibold text-black">Laravel • Vue</p>
                                    </div>
                                    <div className="rounded-xl border border-black/10 bg-white px-4 py-2">
                                        <p className="text-xs text-black/50">Work</p>
                                        <p className="font-semibold text-black">BD + International</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                                    <Link to="/me">About Me</Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                >
                                    <Link to="/hire">Book Consulting</Link>
                                </Button>
                                <Button asChild variant="secondary" className="bg-black/5 text-black hover:bg-black/10">
                                    <Link to="/cv">Download CV</Link>
                                </Button>
                            </div>
                        </div>

                        {/* Right: Illustration / Hero Image (FREE inline SVG laptop) */}
                        <div className="relative">
                            <div className="absolute -inset-4 rounded-3xl bg-red-500/10 blur-2xl" />
                            <div className="relative rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm font-semibold text-black">Building UI that sells</p>
                                        <p className="text-xs text-black/50">Modern, clean, responsive</p>
                                    </div>

                                </div>

                                {/* Laptop SVG */}
                                <svg viewBox="0 0 640 420" className="w-full h-auto">
                                    <defs>
                                        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
                                            <stop offset="0" stopColor="#0f172a" />
                                            <stop offset="1" stopColor="#111827" />
                                        </linearGradient>
                                        <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0" stopColor="#ef4444" />
                                            <stop offset="1" stopColor="#fb7185" />
                                        </linearGradient>
                                    </defs>

                                    {/* Laptop body */}
                                    <rect x="120" y="70" width="400" height="250" rx="18" fill="#111827" opacity="0.95" />
                                    <rect x="145" y="95" width="350" height="200" rx="12" fill="url(#screen)" />

                                    {/* UI bars on screen */}
                                    <rect x="165" y="112" width="210" height="14" rx="7" fill="#ffffff" opacity="0.10" />
                                    <rect x="165" y="138" width="290" height="10" rx="5" fill="#ffffff" opacity="0.08" />

                                    <rect x="165" y="170" width="140" height="48" rx="10" fill="#ffffff" opacity="0.06" />
                                    <rect x="320" y="170" width="135" height="48" rx="10" fill="#ffffff" opacity="0.06" />

                                    <rect x="165" y="230" width="290" height="12" rx="6" fill="url(#accent)" opacity="0.95" />
                                    <rect x="165" y="255" width="210" height="10" rx="5" fill="#ffffff" opacity="0.08" />
                                    <rect x="165" y="275" width="260" height="10" rx="5" fill="#ffffff" opacity="0.08" />

                                    {/* Webcam dot */}
                                    <circle cx="320" cy="84" r="4" fill="#ffffff" opacity="0.25" />

                                    {/* Laptop base */}
                                    <path
                                        d="M90 330h460c12 0 20 8 18 18l-6 26H78l-6-26c-2-10 6-18 18-18z"
                                        fill="#0b1220"
                                        opacity="0.95"
                                    />
                                    <rect x="260" y="342" width="120" height="8" rx="4" fill="#ffffff" opacity="0.08" />
                                </svg>

                                {/* small chips */}
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {["Vue", "Tailwind", "Bootstrap 5", "Laravel"].map((t) => (
                                        <span
                                            key={t}
                                            className="text-xs font-semibold rounded-full border border-black/10 bg-white px-3 py-1 text-black/80"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </Container>
        </section>
    )
}