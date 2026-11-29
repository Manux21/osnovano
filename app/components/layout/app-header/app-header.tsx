import { computed, defineComponent, ref } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { MainNavigation } from '~/components/navigation/main-navigation/main-navigation'
import { Logo } from '~/components/ui/logo/logo'
import { Button } from '~/components/ui/button/button'
import { TextView } from '~/components/ui/text-view/text-view'
import { ROUTES } from '~/constants/routes'

import s from './app-header.module.css'

export const AppHeader = defineComponent({
    name: 'AppHeader',

    setup() {
        const route = useRoute()
        const { close, toggle, isOpen } = useNavigation()
        const { isScrolled } = useScrollState()
        const header = ref<HTMLElement | null>(null)
        const { tone, onMedia } = useHeaderTone(header)
        const { mode } = useAppearance()
        const isDark = computed(() => (isOpen.value ? mode.value === 'dark' : tone.value === 'dark'))
        const isHome = computed(() => route.path === ROUTES.home)
        const atHeroStart = computed(() => isHome.value && onMedia.value && !isScrolled.value && !isOpen.value)

        function handleToggle() {
            toggle()
        }

        return () => (
            <header
                ref={header}
                class={[
                    s.root,
                    isDark.value && s.dark,
                    onMedia.value && !isOpen.value && s.onMedia,
                    isScrolled.value && s.scrolled,
                    isOpen.value && s.over,
                    atHeroStart.value && s.heroStart,
                ]}
            >
                <PageContainer class={isHome.value && s.homeContainer}>
                    <div class={s.inner}>
                        <NuxtLink class={s.logo} to={ROUTES.home} aria-label="Основано, главная">
                            <Logo />
                        </NuxtLink>
                        <div class={s.desktop}>
                            <MainNavigation />
                        </div>
                        <Button class={s.contact} to={ROUTES.contact} variant="inline" onClick={close}>
                            Обсудить проект <span aria-hidden="true">↗</span>
                        </Button>
                        <button
                            class={s.menu}
                            type="button"
                            aria-expanded={isOpen.value}
                            aria-controls="mobile-navigation"
                            onClick={handleToggle}
                        >
                            <TextView tag="span" variant="label">
                                {isOpen.value ? 'Закрыть' : 'Меню'}
                            </TextView>
                        </button>
                    </div>
                </PageContainer>
            </header>
        )
    },
})
