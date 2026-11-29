import { defineComponent } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { AppLink } from '~/components/ui/app-link/app-link'
import { Button } from '~/components/ui/button/button'
import { Reveal } from '~/components/ui/reveal/reveal'
import { TextView } from '~/components/ui/text-view/text-view'
import { COMPANY } from '~/data/company'

import s from './contact-section.module.css'

export const ContactSection = defineComponent({
    name: 'ContactSection',

    setup() {
        const inquiryEmail = `mailto:${COMPANY.email}?subject=${encodeURIComponent('Новый проект')}`

        return () => (
            <section class={s.root} id="contact" data-theme="light">
                <PageContainer>
                    <Reveal class={s.layout} effect="fade">
                        <div class={s.intro}>
                            <TextView tag="span" variant="label">Контакт</TextView>
                            <TextView tag="h2" variant="heading">Расскажите про участок и задачу</TextView>
                        </div>
                        <div class={s.action}>
                            <TextView variant="lead">
                                Укажите, где находится объект, его площадь и желаемые сроки.
                            </TextView>
                            <Button href={inquiryEmail} arrow>Написать нам</Button>
                        </div>
                        <address class={s.address}>
                            <AppLink to={inquiryEmail} external>
                                <TextView tag="span" variant="subheading">{COMPANY.email}</TextView>
                            </AppLink>
                            <AppLink to={COMPANY.phoneHref} external>
                                <TextView tag="span" variant="subheading">{COMPANY.phone}</TextView>
                            </AppLink>
                            <TextView variant="body">{COMPANY.address}</TextView>
                        </address>
                    </Reveal>
                </PageContainer>
            </section>
        )
    },
})
