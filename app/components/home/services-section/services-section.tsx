import { defineComponent } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { AppImage } from '~/components/ui/app-image/app-image'
import { Reveal } from '~/components/ui/reveal/reveal'
import { TextView } from '~/components/ui/text-view/text-view'
import { SERVICES } from '~/data/services'
import { ROUTES } from '~/constants/routes'
import type { TProjectCategory } from '~/types/project'

import s from './services-section.module.css'

const SERVICE_PROJECTS: Record<TProjectCategory, string> = {
    architecture: 'street-portrait',
    interior: 'kvartira-mod',
    commercial: 'mriya-spa',
}

export const ServicesSection = defineComponent({
    name: 'ServicesSection',

    setup() {
        const { getBySlug } = useProjects()
        const cards = SERVICES.map((service) => ({
            service,
            image: getBySlug(SERVICE_PROJECTS[service.id])?.cover.preview,
        }))

        return () => (
            <section id="services" aria-labelledby="services-title">
                <PageContainer>
                    <div class={s.layout}>
                        <Reveal tag="header" class={s.heading}>
                            <TextView tag="p" variant="label">Направления</TextView>
                            <TextView tag="h2" variant="heading" id="services-title">Берём проект целиком</TextView>
                            <TextView variant="lead" class={s.intro}>
                                От первой посадки до авторского надзора. Состав разделов собираем под задачу, а не под шаблон.
                            </TextView>
                        </Reveal>
                        <ul class={s.list}>
                            {cards.map(({ service, image }, index) => (
                                <Reveal tag="li" key={service.id} step={index}>
                                    <NuxtLink
                                        class={s.item}
                                        to={{ path: ROUTES.projects, query: { category: service.id } }}
                                        aria-label={`Смотреть проекты по направлению «${service.title}»`}
                                    >
                                        <div class={s.copy}>
                                            <TextView tag="h3" variant="subheading">{service.title}</TextView>
                                            <TextView variant="body">{service.description}</TextView>
                                        </div>
                                        <div class={s.visual} aria-hidden="true">
                                            {image && (
                                                <AppImage
                                                    class={s.media}
                                                    src={image.src}
                                                    width={image.width}
                                                    height={image.height}
                                                    alt=""
                                                    contain
                                                    sizes="(min-width: 1080px) 260px, (min-width: 700px) 28vw, 100vw"
                                                />
                                            )}
                                            <span class={s.arrow}>→</span>
                                        </div>
                                    </NuxtLink>
                                </Reveal>
                            ))}
                        </ul>
                    </div>
                </PageContainer>
            </section>
        )
    },
})
