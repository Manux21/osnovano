import { defineComponent, nextTick, onBeforeUnmount, ref, watch } from 'vue'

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
        const poster = assetPath('/images/home/hero-01-first-frame.jpg')
        const showVideos = useHeroVideoPlayback()
        const activeVideoIndex = ref(0)
        const videoElements = ref<Array<HTMLVideoElement | null>>([])

        async function switchToVideo(nextIndex: number) {
            const currentIndex = activeVideoIndex.value
            const currentVideo = videoElements.value[currentIndex]
            const nextVideo = videoElements.value[nextIndex]

            if (!nextVideo) return

            try {
                nextVideo.currentTime = 0
                await nextVideo.play()
                if (!showVideos.value || nextVideo !== videoElements.value[nextIndex]) return

                activeVideoIndex.value = nextIndex
                await nextTick()
                currentVideo?.pause()
                if (currentVideo) currentVideo.currentTime = 0
            } catch {
                if (!showVideos.value || nextVideo !== videoElements.value[nextIndex]) return

                const fallbackIndex = (nextIndex + 1) % HERO_VIDEOS.length
                if (fallbackIndex !== currentIndex) await switchToVideo(fallbackIndex)
            }
        }

        function playNextVideo() {
            void switchToVideo((activeVideoIndex.value + 1) % HERO_VIDEOS.length)
        }

        watch(showVideos, async (enabled) => {
            if (!enabled) {
                videoElements.value.forEach((video) => video?.pause())
                activeVideoIndex.value = 0
                return
            }

            await nextTick()
            if (!showVideos.value) return

            await videoElements.value[0]?.play().catch(() => {
                // Keep the poster visible if autoplay is blocked.
            })
        })

        onBeforeUnmount(() => videoElements.value.forEach((video) => video?.pause()))

        return () => (
            <section class={s.root} data-header-tone="dark">
                <div
                    class={s.scene}
                    style={{ '--hero-poster': `url(${poster})` }}
                    aria-hidden="true"
                >
                    {showVideos.value && HERO_VIDEOS.map((video, index) => (
                        <video
                            key={video}
                            ref={(element) => {
                                videoElements.value[index] = element as HTMLVideoElement | null
                            }}
                            class={[s.video, index === activeVideoIndex.value && s.videoActive]}
                            src={assetPath(video)}
                            data-centered={index === 1 || index === 3 ? '' : undefined}
                            autoplay={index === 0}
                            muted
                            playsinline
                            preload={index === 0 ? 'auto' : 'none'}
                            poster={index === 0 ? poster : undefined}
                            onEnded={index === activeVideoIndex.value ? playNextVideo : undefined}
                        />
                    ))}
                    <span class={s.photoVeil} />
                </div>
                <PageContainer>
                    <div class={s.frame}>
                        <div class={s.content}>
                            <h1 class={s.heroTitle}>
                                <span>От идеи —</span>
                                <span>к{'\u00a0'}пространству</span>
                                <span>для жизни</span>
                            </h1>
                            <TextView class={s.description} variant="lead">
                                Архитектурное бюро в Москве. Проектируем дома, интерьеры и общественные пространства.
                            </TextView>
                            <div class={s.actions}>
                                <Button to={ROUTES.projects} variant="outline" arrow>
                                    Смотреть проекты
                                </Button>
                            </div>
                        </div>
                    </div>
                </PageContainer>
            </section>
        )
    },
})
