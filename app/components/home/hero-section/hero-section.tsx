import { defineComponent, nextTick, onBeforeUnmount, ref, watch } from 'vue'

import { PageContainer } from '~/components/layout/page-container/page-container'
import { Button } from '~/components/ui/button/button'
import { Logo } from '~/components/ui/logo/logo'
import { ROUTES } from '~/constants/routes'

import s from './hero-section.module.css'

const HERO_VIDEOS = ['hero-01', 'hero-02', 'hero-03', 'hero-04', 'hero-05']

export const HeroSection = defineComponent({
    name: 'HeroSection',

    setup() {
        const assetPath = useAssetPath()
        const poster = assetPath('/images/home/hero-01-first-frame.jpg')
        const showVideos = useHeroVideoPlayback()
        const activeVideoIndex = ref(0)
        const paused = ref(false)
        const progress = ref(0)
        const videoElements: Array<HTMLVideoElement | null> = []
        let pendingVideoIndex: number | undefined
        let selection = 0

        function updateProgress(video: HTMLVideoElement) {
            progress.value = Number.isFinite(video.duration) && video.duration > 0
                ? Math.min(video.currentTime / video.duration, 1)
                : 0
        }

        async function switchToVideo(nextIndex: number, automatic = false) {
            if (nextIndex === pendingVideoIndex) return

            const request = ++selection
            if (pendingVideoIndex !== undefined) videoElements[pendingVideoIndex]?.pause()
            pendingVideoIndex = undefined

            const current = videoElements[activeVideoIndex.value]
            const next = videoElements[nextIndex]
            if (!next || next === current) return

            pendingVideoIndex = nextIndex
            try {
                next.currentTime = 0
                await next.play()
            } catch {
                if (request !== selection) return

                pendingVideoIndex = undefined
                const fallbackIndex = (nextIndex + 1) % HERO_VIDEOS.length
                if (automatic && fallbackIndex !== activeVideoIndex.value) {
                    void switchToVideo(fallbackIndex, true)
                } else if (current?.ended) {
                    paused.value = true
                }
                return
            }

            if (request !== selection) return

            pendingVideoIndex = undefined
            current?.pause()
            if (paused.value) next.pause()
            activeVideoIndex.value = nextIndex
            updateProgress(next)
        }

        function playNextVideo() {
            if (!paused.value && pendingVideoIndex === undefined) {
                void switchToVideo((activeVideoIndex.value + 1) % HERO_VIDEOS.length, true)
            }
        }

        async function playCurrentVideo() {
            const current = videoElements[activeVideoIndex.value]
            if (!current) return

            const request = selection
            paused.value = false
            try {
                await current.play()
            } catch {
                if (request === selection && current === videoElements[activeVideoIndex.value]) {
                    paused.value = true
                }
            }
        }

        function togglePlayback() {
            if (paused.value) {
                void playCurrentVideo()
            } else {
                paused.value = true
                videoElements[activeVideoIndex.value]?.pause()
            }
        }

        watch(showVideos, async (enabled) => {
            if (!enabled) {
                selection++
                pendingVideoIndex = undefined
                videoElements.forEach((video) => video?.pause())
                activeVideoIndex.value = 0
                paused.value = false
                progress.value = 0
                return
            }

            await nextTick()
            if (showVideos.value) void playCurrentVideo()
        })

        onBeforeUnmount(() => {
            selection++
            videoElements.forEach((video) => video?.pause())
        })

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
                                videoElements[index] = element as HTMLVideoElement | null
                            }}
                            class={[s.video, index === activeVideoIndex.value && s.videoActive]}
                            src={assetPath(`/video/${video}.mp4`)}
                            data-centered={index === 1 || index === 3 ? '' : undefined}
                            autoplay={index === 0}
                            muted
                            playsinline
                            preload={index === 0 ? 'auto' : 'none'}
                            poster={index === 0 ? poster : undefined}
                            onEnded={index === activeVideoIndex.value ? playNextVideo : undefined}
                            onTimeupdate={index === activeVideoIndex.value
                                ? (event: Event) => updateProgress(event.currentTarget as HTMLVideoElement)
                                : undefined}
                        />
                    ))}
                    <span class={s.photoVeil} />
                </div>
                <PageContainer>
                    <div class={s.frame}>
                        <NuxtLink class={s.wordmark} to={ROUTES.home} aria-label="Основано, главная">
                            <Logo size="full" />
                        </NuxtLink>
                        <div class={s.rail}>
                            <div class={s.intro}>
                                <h1 class={s.heroTitle}>Архитектурное бюро в Москве</h1>
                                <p class={s.description}>Дома, интерьеры и общественные пространства.</p>
                            </div>
                            <Button class={s.projectLink} to={ROUTES.projects} variant="inline">
                                Смотреть проекты <span class={s.projectArrow} aria-hidden="true">↗</span>
                            </Button>
                            {showVideos.value && (
                                <div class={s.reel} role="group" aria-label="Видеоряд">
                                    <div class={s.reelTracks}>
                                        <span class={s.reelLabel} aria-hidden="true">
                                            Кадры
                                            <span>{String(activeVideoIndex.value + 1).padStart(2, '0')} / {String(HERO_VIDEOS.length).padStart(2, '0')}</span>
                                        </span>
                                        <div class={s.segments}>
                                            {HERO_VIDEOS.map((video, index) => (
                                                <button
                                                    key={video}
                                                    class={s.segment}
                                                    type="button"
                                                    aria-label={`Ролик ${index + 1} из ${HERO_VIDEOS.length}`}
                                                    aria-pressed={index === activeVideoIndex.value}
                                                    onClick={() => { void switchToVideo(index) }}
                                                >
                                                    <span class={s.thumbnail} aria-hidden="true">
                                                        <img
                                                            src={assetPath(`/images/home/frames/${video}.jpg`)}
                                                            alt=""
                                                            width={192}
                                                            height={108}
                                                            loading="lazy"
                                                            decoding="async"
                                                        />
                                                        {index === activeVideoIndex.value && (
                                                            <span class={s.track}>
                                                                <span class={s.progress} style={{ transform: `scaleX(${progress.value})` }} />
                                                            </span>
                                                        )}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <button
                                        class={s.playback}
                                        type="button"
                                        aria-label={paused.value ? 'Воспроизвести видео' : 'Поставить видео на паузу'}
                                        onClick={togglePlayback}
                                    >
                                        <span class={paused.value ? s.play : s.pause} aria-hidden="true" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </PageContainer>
            </section>
        )
    },
})
