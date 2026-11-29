import { defineComponent } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { ProjectGrid } from '~/components/project/project-grid/project-grid'
import { Button } from '~/components/ui/button/button'
import { TextView } from '~/components/ui/text-view/text-view'
import { ROUTES } from '~/constants/routes'

import s from './projects-section.module.css'

export const ProjectsSection = defineComponent({
    name: 'ProjectsSection',

    setup() {
        const { getFeatured } = useProjects()
        const projects = getFeatured()

        return () => (
            <section class={s.root}>
                <PageContainer>
                    <header class={s.header}>
                        <div class={s.heading}>
                            <TextView tag="h2" variant="heading">Реализованные проекты</TextView>
                            <TextView variant="lead">
                                Архитектура, интерьеры и общественные пространства
                            </TextView>
                        </div>
                        <Button to={ROUTES.projects} variant="inline" arrow>
                            Все проекты
                        </Button>
                    </header>
                    <ProjectGrid projects={projects} featured />
                </PageContainer>
            </section>
        )
    },
})
