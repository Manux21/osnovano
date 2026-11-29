import { defineComponent, nextTick, onMounted, ref } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { Button } from '~/components/ui/button/button'
import { TextView } from '~/components/ui/text-view/text-view'
import { ROUTES } from '~/constants/routes'
import { prefersReducedMotion } from '~/utils/motion'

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
        const showVideos = ref(false)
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
                activeVideoIndex.value = nextIndex
                await nextTick()
                currentVideo?.pause()
                if (currentVideo) currentVideo.currentTime = 0
            } catch {
                const fallbackIndex = (nextIndex + 1) % HERO_VIDEOS.length
                if (fallbackIndex !== currentIndex) await switchToVideo(fallbackIndex)
            }
        }

        function playNextVideo() {
            void switchToVideo((activeVideoIndex.value + 1) % HERO_VIDEOS.length)
        }

        onMounted(async () => {
            if (prefersReducedMotion()) return

            showVideos.value = true
            await nextTick()
            await videoElements.value[0]?.play().catch(() => {
                // Keep the poster visible if autoplay is blocked.
            })
        })

        return () => (
            <section class={s.root} data-header-tone="dark">
                <div
                    class={s.scene}
                    style={{ '--hero-poster': `url(${assetPath('/images/home/hero.jpg')})` }}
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
                            autoplay={index === 0}
                            muted
                            playsinline
                            preload={index === 0 ? 'auto' : 'none'}
                            poster={index === 0 ? assetPath('/images/home/hero.jpg') : undefined}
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
