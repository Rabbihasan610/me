export type ProjectTag = "Sale" | "Contract" | "Consulting"

export type Project = {
    title: string
    slug: string
    tag: ProjectTag
    stack: string[]        // e.g. ["Laravel", "React", "Tailwind"]
    short: string          // list page description
    overview: string       // details page overview
    features: string[]
    links?: {
        live?: string
        demo?: string
        github?: string
    }
}