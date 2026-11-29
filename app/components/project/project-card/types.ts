import type { TProject } from '~/types/project'

export type TProjectCardProps = {
    project: TProject
    priority?: boolean
    showExcerpt?: boolean
    sizes?: string
}
