export type BlogPost = {
    title: string
    slug: string
    date: string
    image: string
    tags: string[]
    excerpt: string
    content: string[] // paragraphs
}