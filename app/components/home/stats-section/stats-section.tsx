import { defineComponent } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { SectionWash } from '~/components/layout/section-wash/section-wash'
import { Button } from '~/components/ui/button/button'
import { TextView } from '~/components/ui/text-view/text-view'
import { ROUTES } from '~/constants/routes'
import { STATS } from '~/data/stats'

import { StatItem } from './stat-item/stat-item'
import s from './stats-section.module.css'

export const StatsSection = defineComponent({
    name: 'StatsSection',

    setup() {
        const { projects } = useProjects()

        return () => (
            <section class={s.root} data-theme="dark">
                <SectionWash>
                    <PageContainer>
                        <div class={s.header}>
                            <TextView tag="h2" variant="heading">Бюро в цифрах</TextView>
                            <Button to={ROUTES.projects} variant="inline" arrow>
                                В каталоге {projects.length}
                            </Button>
                        </div>
                        <div class={s.list}>
                            {STATS.map((stat, index) => (
                                <StatItem
                                    key={stat.id}
                                    value={stat.value}
                                    label={stat.label}
                                    emphasized={stat.id === 'projects' || stat.id === 'area'}
                                    step={index}
                                />
                            ))}
                        </div>
                    </PageContainer>
                </SectionWash>
            </section>
        )
    },
})
