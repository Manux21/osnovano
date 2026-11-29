export type TProjectCategory = 'architecture' | 'interior' | 'commercial'

export type TProjectImage = {
    src: string
    width: number
    height: number
}

export type TProjectGalleryImage = TProjectImage & { wide?: TProjectImage }

export type TProject = {
    id: string
    slug: string
    order: number
    title: string
    category: TProjectCategory
    location: string
    year?: number
    area?: number
    excerpt: string
    description: string
    cover: TProjectImage & { preview: TProjectImage }
    gallery: TProjectGalleryImage[]
    featured?: number
}
