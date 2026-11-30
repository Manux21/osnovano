import { defineComponent } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { Reveal } from '~/components/ui/reveal/reveal'
import { TextView } from '~/components/ui/text-view/text-view'
import { TEAM } from '~/data/team'

import s from './team-section.module.css'

export const TeamSection = defineComponent({
    name: 'TeamSection',

    setup() {
        return () => (
            <section class={s.root}>
                <PageContainer>
                    <div class={s.layout}>
                        <Reveal tag="header" effect="fade">
                            <TextView tag="h2" variant="label" class={s.heading}>Основатели</TextView>
                        </Reveal>
                        <div class={s.list}>
                            {TEAM.map((member, index) => (
                                <Reveal tag="article" class={s.item} key={member.id} step={index % 3}>
                                    <TextView tag="span" variant="label">{member.role}</TextView>
                                    <TextView tag="h3" variant="subheading">{member.name}</TextView>
                                    <TextView variant="caption">{member.responsibility}</TextView>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </PageContainer>
            </section>
        )
    },
})
