import { defineComponent } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { AppImage } from '~/components/ui/app-image/app-image'
import { Reveal } from '~/components/ui/reveal/reveal'
import { TextView } from '~/components/ui/text-view/text-view'
import { ROUTES } from '~/constants/routes'
import { COMPANY } from '~/data/company'
import { STATS } from '~/data/stats'
import { TEAM } from '~/data/team'

import s from './about-section.module.css'

export const AboutSection = defineComponent({
    name: 'AboutSection',

    setup() {
        return () => (
            <section id="about" aria-labelledby="about-title">
                <PageContainer>
                    <Reveal id="bureau-profile" class={s.profile} effect="fade">
                        <div class={s.story}>
                            <header class={s.intro}>
                                <TextView tag="p" variant="label">
                                    Бюро · {COMPANY.city} · с {COMPANY.founded} года
                                </TextView>
                                <TextView tag="h2" variant="heading" id="about-title">
                                    Доводим проект до стройки
                                </TextView>
                                <TextView variant="lead">
                                    Ведём немного проектов одновременно, чтобы отвечать за каждое решение. В работе важны ясная посадка, честный материал и естественный свет.
                                </TextView>
                            </header>
                            <section id="founders" class={s.founders} aria-labelledby="founders-title">
                                <TextView tag="h3" variant="label" id="founders-title">Основатели</TextView>
                                {TEAM.map((member) => (
                                    <article class={s.person} key={member.id}>
                                        <TextView tag="h4" variant="subheading">{member.name}</TextView>
                                        <TextView variant="body">{member.role}</TextView>
                                    </article>
                                ))}
                            </section>
                            <dl class={s.figures} aria-label="Бюро в цифрах">
                                <div>
                                    <TextView tag="dt" variant="body">Проектов</TextView>
                                    <TextView tag="dd" variant="number">{STATS.projects}</TextView>
                                </div>
                                <div>
                                    <TextView tag="dt" variant="body">Городов</TextView>
                                    <TextView tag="dd" variant="number">{STATS.cities}</TextView>
                                </div>
                                <div>
                                    <TextView tag="dt" variant="body">м² реализовано</TextView>
                                    <TextView tag="dd" variant="number">{STATS.area.toLocaleString('ru-RU')}</TextView>
                                </div>
                            </dl>
                        </div>
                        <figure class={s.media}>
                            <NuxtLink
                                to={`${ROUTES.projects}/agalarovo`}
                                class={s.projectLink}
                                aria-label="Смотреть проект «Сады Майендорф»"
                            >
                                <AppImage
                                    src="/images/projects/agalarovo/01.jpg"
                                    alt=""
                                    width={2000}
                                    height={2000}
                                    contain
                                />
                                <TextView tag="span" variant="caption" class={s.caption}>
                                    Сады Майендорф <span aria-hidden="true">↗</span>
                                </TextView>
                            </NuxtLink>
                        </figure>
                    </Reveal>
                </PageContainer>
            </section>
        )
    },
})
