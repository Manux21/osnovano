import { defineComponent, onBeforeUnmount, onMounted, ref } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { ProjectCard } from '~/components/project/project-card/project-card'
import { FEATURED_SIZES } from '~/components/project/project-grid/constants'
import { Button } from '~/components/ui/button/button'
import { Reveal } from '~/components/ui/reveal/reveal'
import { TextView } from '~/components/ui/text-view/text-view'
import { ROUTES } from '~/constants/routes'
import { prefersReducedMotion } from '~/utils/motion'

import s from './projects-section.module.css'

export const ProjectsSection = defineComponent({
    name: 'ProjectsSection',

    setup() {
        const { getFeatured, projects } = useProjects()
        const slides = [...getFeatured(), ...projects.filter((project) => project.featured === undefined)]
        const track = ref<HTMLUListElement | null>(null)
        const atStart = ref(true)
        const atEnd = ref(false)
        let resizeObserver: ResizeObserver | undefined

        function updateArrows() {
            const list = track.value
            if (!list) return

            atStart.value = list.scrollLeft <= 1
            atEnd.value = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1
        }

        function advance(direction: -1 | 1, animate: boolean) {
            const list = track.value
            if (!list || list.children.length < 2) return

            const first = list.children[0].getBoundingClientRect()
            const second = list.children[1].getBoundingClientRect()
            list.scrollBy({
                left: (second.left - first.left) * direction,
                behavior: animate && !prefersReducedMotion() ? 'smooth' : 'auto',
            })
        }

        function handleTrackKey(event: KeyboardEvent) {
            if (event.target !== track.value || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return

            event.preventDefault()
            advance(event.key === 'ArrowLeft' ? -1 : 1, false)
        }

        onMounted(() => {
            if (!track.value) return

            resizeObserver = new ResizeObserver(updateArrows)
            resizeObserver.observe(track.value)
            updateArrows()
        })

        onBeforeUnmount(() => resizeObserver?.disconnect())

        return () => (
            <section aria-labelledby="featured-projects-title">
                <PageContainer>
                    <Reveal tag="header" class={s.header}>
                        <div class={s.heading}>
                            <TextView tag="h2" variant="heading" id="featured-projects-title">Реализованные проекты</TextView>
                            <TextView variant="lead">
                                Архитектура, интерьеры и общественные пространства
                            </TextView>
                        </div>
                        <div class={s.actions}>
                            <Button to={ROUTES.projects} variant="inline" arrow>
                                Все проекты
                            </Button>
                            <div class={s.controls} role="group" aria-label="Листать проекты">
                                <button
                                    type="button"
                                    aria-label="Предыдущий проект"
                                    aria-controls="home-projects"
                                    disabled={atStart.value}
                                    onClick={(event) => advance(-1, event.detail > 0)}
                                >
                                    <span aria-hidden="true">←</span>
                                </button>
                                <button
                                    type="button"
                                    aria-label="Следующий проект"
                                    aria-controls="home-projects"
                                    disabled={atEnd.value}
                                    onClick={(event) => advance(1, event.detail > 0)}
                                >
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>
                        </div>
                    </Reveal>
                    <Reveal effect="fade" step={1}>
                        <ul
                            ref={track}
                            id="home-projects"
                            class={s.track}
                            aria-label="Реализованные проекты"
                            tabIndex={0}
                            onScroll={updateArrows}
                            onKeydown={handleTrackKey}
                        >
                            {slides.map((project, index) => (
                                <li class={s.slide} key={project.id}>
                                    <ProjectCard project={project} showExcerpt priority={index === 0} sizes={FEATURED_SIZES[0]} />
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </PageContainer>
            </section>
        )
    },
})
