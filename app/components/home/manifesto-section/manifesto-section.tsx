import { defineComponent } from 'vue'

import { BlueprintField } from '~/components/graphics/blueprint-field/blueprint-field'
import { PageContainer } from '~/components/layout/page-container/page-container'
import { Reveal } from '~/components/ui/reveal/reveal'
import { TextView } from '~/components/ui/text-view/text-view'
import { PRINCIPLES } from '~/data/principles'

import { MANIFESTO_WORDS } from './constants'
import s from './manifesto-section.module.css'

export const ManifestoSection = defineComponent({
    name: 'ManifestoSection',

    setup() {
        return () => (
            <section id="manifesto" class={s.root} data-theme="dark">
                <div class={s.art}>
                    <BlueprintField />
                </div>
                <PageContainer class={s.panel}>
                    <Reveal class={s.layout} effect="fade">
                        <div class={s.head}>
                            <TextView tag="span" variant="label">Манифест</TextView>
                        </div>
                        <TextView tag="blockquote" variant="quote" class={s.quote}>
                            {MANIFESTO_WORDS.map((word, index) => (
                                <span
                                    class={s.word}
                                    key={`${index}-${word}`}
                                    style={{ '--index': index }}
                                >
                                    {`${word} `}
                                </span>
                            ))}
                        </TextView>
                    </Reveal>
                    <div class={s.grid}>
                        {PRINCIPLES.map((principle, index) => (
                            <Reveal tag="article" class={s.item} key={principle.id} effect="fade" step={index + 1}>
                                <TextView tag="h3" variant="subheading">{principle.title}</TextView>
                                <TextView variant="caption">{principle.text}</TextView>
                            </Reveal>
                        ))}
                    </div>
                </PageContainer>
            </section>
        )
    },
})
