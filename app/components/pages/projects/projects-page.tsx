import { computed, defineComponent } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { ProjectGrid } from '~/components/project/project-grid/project-grid'
import { Reveal } from '~/components/ui/reveal/reveal'
import { TextView } from '~/components/ui/text-view/text-view'
import { CATEGORY_LABELS, PROJECT_CATEGORIES } from '~/constants/categories'
import { ROUTES } from '~/constants/routes'
import type { TProjectCategory } from '~/types/project'

import s from './projects-page.module.css'

export const ProjectsPage = defineComponent({
    name: 'ProjectsPage',

    setup() {
        const { projects: allProjects, getByCategory } = useProjects()
        const route = useRoute()
        const router = useRouter()

        const selected = computed(() => PROJECT_CATEGORIES.find((category) => category === route.query.category))
        const projects = computed(() => getByCategory(selected.value))

        function selectCategory(category?: TProjectCategory) {
            const query = { ...route.query }
            if (category) query.category = category
            else delete query.category
            void router.replace({ query, hash: route.hash })
        }

        const categoryHandlers = Object.fromEntries(
            PROJECT_CATEGORIES.map((category) => [
                category,
                () => selectCategory(category),
            ]),
        ) as Record<TProjectCategory, () => void>

        usePageSeo({
            title: 'Проекты',
            description: 'Архитектура, интерьеры и общественные пространства бюро Основано.',
            path: ROUTES.projects,
        })

        return () => (
            <main class={s.root}>
                <PageContainer>
                    <Reveal class={s.header} tag="header">
                        <TextView tag="span" variant="label">
                            Архив — {allProjects.length} проектов
                        </TextView>
                        <TextView tag="h1" variant="title">Проекты</TextView>
                        <TextView variant="lead">
                            Реализованные проекты в архитектуре, интерьерах и общественных пространствах.
                        </TextView>
                    </Reveal>
                    <div class={s.filters} role="group" aria-label="Фильтр по категориям">
                        <button
                            class={[s.filter, !selected.value && s.active]}
                            type="button"
                            aria-pressed={!selected.value}
                            onClick={() => selectCategory()}
                        >
                            <TextView tag="span" variant="label">Все</TextView>
                        </button>
                        {PROJECT_CATEGORIES.map((category) => (
                            <button
                                key={category}
                                class={[s.filter, selected.value === category && s.active]}
                                type="button"
                                aria-pressed={selected.value === category}
                                onClick={categoryHandlers[category]}
                            >
                                <TextView tag="span" variant="label">
                                    {CATEGORY_LABELS[category]}
                                </TextView>
                            </button>
                        ))}
                    </div>
                    <ProjectGrid projects={projects.value} />
                </PageContainer>
            </main>
        )
    },
})
