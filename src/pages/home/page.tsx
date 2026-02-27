import Hero from "./sections/Hero"
import Highlights from "./sections/Highlights"
import ServicesPreview from "./sections/ServicesPreview"
import FeaturedProjects from "./sections/FeaturedProjects"
import ConsultingCTA from "./sections/ConsultingCTA"
import SellCTA from "./sections/SellCTA"
import BlogPreview from "./sections/BlogPreview"
import ContactCTA from "./sections/ContactCTA"
import SEO from "@/components/shared/SEO"

export default function HomePage() {
    return (
        <div className="space-y-16 py-10">

            <SEO
                title="Home"
                description="Rabbi Hasan is a Full Stack Developer building SaaS, POS, E-commerce and scalable web applications using React and Laravel."
            />

            <Hero />
            <Highlights />
            <ServicesPreview />
            <FeaturedProjects />
            <ConsultingCTA />
            <SellCTA />
            <BlogPreview />
            <ContactCTA />
        </div>
    )
}