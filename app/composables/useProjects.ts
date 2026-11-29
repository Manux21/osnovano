import { PROJECTS } from '~/data/projects'
import type { TProject, TProjectCategory } from '~/types/project'

export function useProjects() {
    const projects = [...PROJECTS].sort((a, b) => a.order - b.order)

    function getBySlug(slug: string): TProject | undefined {
        return projects.find((project) => project.slug === slug)
    }

    function getFeatured(): TProject[] {
        return projects
            .filter((project) => project.featured !== undefined)
            .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))
    }

    function getByCategory(category?: TProjectCategory): TProject[] {
        if (!category) {
            return projects
        }

        return projects.filter((project) => project.category === category)
    }

    function getNext(slug: string): TProject | undefined {
        const current = getBySlug(slug)
        if (!current) return undefined

        const categoryProjects = getByCategory(current.category)
        if (categoryProjects.length < 2) return undefined

        const index = categoryProjects.indexOf(current)
        return categoryProjects[(index + 1) % categoryProjects.length]
    }

    return {
        projects,
        getBySlug,
        getFeatured,
        getByCategory,
        getNext,
    }
}
