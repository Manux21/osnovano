import { defineComponent } from 'vue'

import { BlueprintField } from '~/components/graphics/blueprint-field/blueprint-field'
import { PageContainer } from '~/components/layout/page-container/page-container'
import { SectionWash } from '~/components/layout/section-wash/section-wash'
import { AppImage } from '~/components/ui/app-image/app-image'
import { Button } from '~/components/ui/button/button'
import { Reveal } from '~/components/ui/reveal/reveal'
import { TextView } from '~/components/ui/text-view/text-view'
import { ROUTES } from '~/constants/routes'
import { PRINCIPLES } from '~/data/principles'

import { MANIFESTO_WORDS } from './constants'
import s from './manifesto-section.module.css'

export const ManifestoSection = defineComponent({
    name: 'ManifestoSection',

    setup() {
        return () => (
            <section class={s.root} data-theme="dark">
                <SectionWash>
                    <BlueprintField />
                    <PageContainer class={s.panel}>
                        <div class={s.layout}>
                            <Reveal class={s.head} effect="fade">
                                <TextView tag="span" variant="label">Манифест</TextView>
                            </Reveal>
                            <Reveal class={s.quote} step={1}>
                                <TextView tag="blockquote" variant="quote">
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
                        </div>
                        <div class={s.grid}>
                            {PRINCIPLES.map((principle, index) => (
                                <Reveal tag="article" class={s.item} key={principle.id} step={index + 1}>
                                    <TextView tag="h3" variant="subheading">{principle.title}</TextView>
                                    <TextView variant="caption">{principle.text}</TextView>
                                    {principle.id === 'material' && (
                                        <figure class={s.example}>
                                            <AppImage
                                                src="/images/projects/rublevsky-pavilion/03.jpg"
                                                width={2000}
                                                height={1125}
                                                alt="Деревянный потолок и красная керамика в открытой кухне павильона"
                                            />
                                            <figcaption class={s.exampleCaption}>
                                                <TextView variant="caption">
                                                    В павильоне Garden Table деревянный потолок и красная керамика выделяют открытую кухню внутри тёмного каркаса.
                                                </TextView>
                                                <Button to={`${ROUTES.projects}/pavilon-rublevsky`} variant="inline" arrow>
                                                    Смотреть Garden Table
                                                </Button>
                                            </figcaption>
                                        </figure>
                                    )}
                                </Reveal>
                            ))}
                        </div>
                    </PageContainer>
                </SectionWash>
            </section>
        )
    },
})
