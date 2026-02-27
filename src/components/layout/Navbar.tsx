import { Link, NavLink } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

const nav = [
    { label: "Home", to: "/" },
    { label: "Profile", to: "/me" },
    { label: "Services", to: "/services" },
    { label: "Projects", to: "/projects" },
    { label: "Consulting", to: "/consulting" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
]

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-white border-b border-black/10">
            <div className="mx-auto max-w-6xl px-6">
                <div className="h-20 flex items-center justify-between">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="text-2xl font-extrabold tracking-tight text-black"
                        style={{ fontFamily: "Poppins, sans-serif" }}
                    >
                        Rabbi<span className="text-red-600">.dev</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8 text-base font-medium">
                        {nav.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `
                  relative pb-1 transition-all duration-300
                  ${isActive
                                        ? "text-red-600 font-semibold"
                                        : "text-black hover:text-red-600"
                                    }
                `
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Desktop Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button
                            asChild
                            size="default"
                            variant="outline"
                            className="border-black/20 text-black hover:border-red-600 hover:text-red-600 text-sm px-5 py-2"
                        >
                            <Link to="/hire">
                                Hire Me
                            </Link>
                        </Button>

                        <Button
                            asChild
                            size="default"
                            className="bg-red-600 text-white hover:bg-red-700 text-sm px-5 py-2"
                        >
                            <Link to="/quote">
                                Get Quote
                            </Link>
                        </Button>
                    </div>

                    {/* Mobile Menu */}
                    <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <button className="p-2">
                                    <Menu className="h-7 w-7 text-black" />
                                </button>
                            </SheetTrigger>

                            <SheetContent side="right" className="bg-white">
                                <div className="mt-10 flex flex-col gap-7">
                                    {nav.map((item) => (
                                        <NavLink
                                            key={item.to}
                                            to={item.to}
                                            className={({ isActive }) =>
                                                isActive
                                                    ? "text-red-600 font-semibold text-xl"
                                                    : "text-black text-xl hover:text-red-600"
                                            }
                                        >
                                            {item.label}
                                        </NavLink>
                                    ))}

                                    <div className="pt-6 border-t border-black/10 flex flex-col gap-4">
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="border-black/20 text-black hover:border-red-600 hover:text-red-600"
                                        >
                                            <Link to="/hire">
                                                Hire Me
                                            </Link>
                                        </Button>

                                        <Button asChild className="bg-red-600 text-white hover:bg-red-700">
                                            <Link to="/quote">
                                                Get Quote
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>

                </div>
            </div>
        </header>
    )
}