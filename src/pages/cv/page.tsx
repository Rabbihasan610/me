import Container from "@/components/layout/Container"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

const CV_URL = "/cv/Rabbi-Hasan-CV.pdf"

export default function DownloadCvPage() {
    return (
        <section className="py-14">
            <Container>
                <div className="max-w-3xl mx-auto">
                    <Card className="relative overflow-hidden p-8 md:p-12 border border-black/10 bg-white shadow-sm">
                        {/* subtle red glow */}
                        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-red-500/5 blur-3xl" />

                        <div className="relative">
                            <h3 className="text-3xl font-extrabold tracking-tight text-black">
                                Download <span className="text-red-600">My CV</span>
                            </h3>

                            <p className="mt-4 text-black/60 text-base leading-relaxed">
                                You can download my latest CV as a PDF file.
                                If you need a custom version (Company profile / Portfolio PDF), message me anytime.
                            </p>

                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                {/* Direct download */}
                                <Button asChild className="bg-red-600 text-white hover:bg-red-700 px-6">
                                    <a href={CV_URL} download>
                                        Download CV (PDF)
                                    </a>
                                </Button>

                                {/* Open in new tab */}
                                <Button
                                    asChild
                                    variant="outline"
                                    className="border-black/20 text-black hover:border-red-600 hover:text-red-600 px-6"
                                >
                                    <a href={CV_URL} target="_blank" rel="noreferrer">
                                        Preview CV
                                    </a>
                                </Button>

                                {/* Contact */}
                                <Button
                                    asChild
                                    variant="outline"
                                    className="border-black/20 text-black hover:border-red-600 hover:text-red-600 px-6"
                                >
                                    <Link to="/contact">Contact</Link>
                                </Button>
                            </div>

                            {/* Extra info */}
                            <div className="mt-8 rounded-2xl border border-black/10 bg-black/5 p-5">
                                <p className="text-sm text-black/70">
                                    <span className="font-semibold text-black">File:</span> Rabbi-Hasan-CV.pdf <br />
                                    <span className="font-semibold text-black">Tip:</span> Replace the PDF anytime to update your CV.
                                </p>
                            </div>
                        </div>

                    </Card>
                </div>
            </Container>
        </section>
    )
}