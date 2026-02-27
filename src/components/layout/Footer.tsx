import { Link } from "react-router-dom"

export default function Footer() {
    return (
        <footer className="border-t border-black/10 bg-white mt-16">
            <div className="mx-auto max-w-6xl px-4 py-12">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Brand */}
                    <div>
                        <h3 className="text-xl font-bold text-black">
                            Rabbi<span className="text-red-600">.dev</span>
                        </h3>
                        <p className="mt-3 text-sm text-black/60 leading-relaxed">
                            Building modern SaaS, POS, E-commerce and scalable web systems
                            using React, Tailwind, shadcn/ui and Laravel.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-black mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/projects" className="text-black/60 hover:text-red-600 transition">
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-black/60 hover:text-red-600 transition">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link to="/consulting" className="text-black/60 hover:text-red-600 transition">
                                    Consulting
                                </Link>
                            </li>
                            <li>
                                <Link to="/blog" className="text-black/60 hover:text-red-600 transition">
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-black/60 hover:text-red-600 transition">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="font-semibold text-black mb-4">Connect</h4>

                        <div className="flex items-center gap-4">

                            {/* GitHub */}
                            <a
                                href="https://github.com/your-github-username"
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-lg border border-black/10 hover:border-red-600 hover:text-red-600 transition"
                            >
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                                    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.2-.8.1-.8.1-.8 1.3.1 2 .1 2 .1 1.2 2 3.2 1.4 4 1.1.1-.9.5-1.4.9-1.7-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.3-3.3 4.3 4.3 0 0 1 .1-3.3s1-.3 3.4 1.3a11.7 11.7 0 0 1 6.2 0c2.4-1.6 3.4-1.3 3.4-1.3a4.3 4.3 0 0 1 .1 3.3 4.7 4.7 0 0 1 1.3 3.3c0 4.7-2.8 5.7-5.5 6 .5.4 1 1.2 1 2.4v3.6c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
                                </svg>
                            </a>

                            {/* LinkedIn */}
                            <a
                                href="https://linkedin.com/in/your-link"
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-lg border border-black/10 hover:border-red-600 hover:text-red-600 transition"
                            >
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6 1.1 6 0 4.88 0 3.5S1.1 1 2.49 1c1.38 0 2.49 1.12 2.49 2.5ZM.5 8h4v15h-4V8Zm7 0h3.8v2.1h.1c.5-.9 1.9-2.1 3.9-2.1 4.2 0 5 2.7 5 6.3V23h-4v-7.5c0-1.8 0-4-2.5-4s-2.9 2-2.9 3.9V23h-4V8Z" />
                                </svg>
                            </a>

                            {/* Email */}
                            <a
                                href="mailto:mdrabbihasan610@gmail.com"
                                className="p-2 rounded-lg border border-black/10 hover:border-red-600 hover:text-red-600 transition"
                            >
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                                    <path d="M12 13 0 6V4l12 7 12-7v2l-12 7Zm0 2L0 8v12h24V8l-12 7Z" />
                                </svg>
                            </a>

                        </div>

                        <p className="mt-4 text-sm text-black/60">
                            Available for freelance & consulting.
                        </p>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-6 border-t border-black/10 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-sm text-black/50">
                    <p>© {new Date().getFullYear()} Rabbi Hasan. All rights reserved.</p>
                    <p>Built with Vue • Tailwind • Bootstrap 5 • Laravel</p>
                </div>
            </div>
        </footer>
    )
}