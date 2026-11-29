import { defineComponent, ref } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { Button } from '~/components/ui/button/button'
import { TextView } from '~/components/ui/text-view/text-view'
import { ROUTES } from '~/constants/routes'

import s from './hero-section.module.css'

const HERO_VIDEOS = [
    '/video/hero-01.mp4',
    '/video/hero-02.mp4',
    '/video/hero-03.mp4',
    '/video/hero-04.mp4',
    '/video/hero-05.mp4',
]

export const HeroSection = defineComponent({
    name: 'HeroSection',

    setup() {
        const assetPath = useAssetPath()
        const dialog = ref<HTMLDialogElement | null>(null)
        const activeVideo = ref<number | null>(null)

        function openVideo() {
            dialog.value?.showModal()
            activeVideo.value = 0
        }

        function nextVideo() {
            const index = activeVideo.value
            if (index !== null && index + 1 < HERO_VIDEOS.length) {
                activeVideo.value = index + 1
            }
        }

        return () => (
            <section class={s.root}>
                <PageContainer class={s.layout}>
                    <div class={s.content}>
                        <TextView tag="h1" variant="title" class={s.title}>
                            От идеи — к{'\u00a0'}пространству для жизни
                        </TextView>
                        <TextView variant="lead">
                            Архитектурное бюро в Москве. Проектируем дома, интерьеры и общественные пространства.
                        </TextView>
                        <div class={s.actions}>
                            <Button to={ROUTES.projects} arrow>Смотреть проекты</Button>
                            <Button variant="inline" aria-haspopup="dialog" onClick={openVideo}>
                                Видео бюро
                            </Button>
                        </div>
                    </div>
                    <figure class={s.media}>
                        <picture>
                            <source
                                media="(max-width: 699px)"
                                srcset={assetPath('/images/home/petrovka-square.webp')}
                                width="960"
                                height="960"
                            />
                            <img
                                src={assetPath('/images/home/petrovka-wide.webp')}
                                width="1600"
                                height="900"
                                alt="Каменный фасад здания на Петровке"
                                fetchpriority="high"
                            />
                        </picture>
                        <figcaption class={s.caption}>
                            <Button to={`${ROUTES.projects}/street-portrait`} variant="inline" arrow>
                                Петровка, Москва
                            </Button>
                        </figcaption>
                    </figure>
                </PageContainer>
                <dialog
                    class={s.dialog}
                    ref={dialog}
                    aria-labelledby="hero-video-title"
                    onClose={() => { activeVideo.value = null }}
                >
                    <div class={s.dialogHeader}>
                        <TextView tag="h2" variant="subheading" id="hero-video-title">Видео бюро</TextView>
                        <Button variant="inline" autofocus onClick={() => dialog.value?.close()}>
                            Закрыть
                        </Button>
                    </div>
                    {activeVideo.value !== null && (
                        <video
                            class={s.video}
                            key={activeVideo.value}
                            src={assetPath(HERO_VIDEOS[activeVideo.value])}
                            controls
                            playsinline
                            autoplay
                            muted
                            onEnded={nextVideo}
                        />
                    )}
                </dialog>
            </section>
        )
    },
})
