import { defineComponent } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { AppImage } from '~/components/ui/app-image/app-image'
import { SectionHeading } from '~/components/ui/section-heading/section-heading'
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
            <section class={s.root} id="services">
                <PageContainer>
                    <SectionHeading
                        index="Направления"
                        title="Берём проект целиком"
                        description="От первой посадки до авторского надзора. Состав разделов собираем под задачу, а не под шаблон."
                    />
                    <div class={s.list}>
                        {cards.map(({ service, image }) => (
                            <NuxtLink
                                key={service.id}
                                class={s.item}
                                to={{ path: ROUTES.projects, query: { category: service.id } }}
                            >
                                {image && (
                                    <AppImage
                                        src={image.src}
                                        width={image.width}
                                        height={image.height}
                                        alt=""
                                        sizes="(min-width: 900px) 33vw, 100vw"
                                    />
                                )}
                                <div class={s.body}>
                                    <TextView tag="h3" variant="subheading">{service.title}</TextView>
                                    <TextView variant="caption">{service.description}</TextView>
                                    <span class={s.link}>
                                        Смотреть проекты <span aria-hidden="true">↗</span>
                                    </span>
                                </div>
                            </NuxtLink>
                        ))}
                    </div>
                </PageContainer>
            </section>
        )
    },
})
