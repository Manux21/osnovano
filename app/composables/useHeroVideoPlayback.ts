import { onBeforeUnmount, onMounted, ref } from 'vue'

const PLAYBACK_QUERY = '(width > 800px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export function useHeroVideoPlayback() {
    const enabled = ref(false)
    let media: MediaQueryList | undefined

    function update() {
        enabled.value = media?.matches ?? false
    }

    onMounted(() => {
        media = window.matchMedia(PLAYBACK_QUERY)
        media.addEventListener('change', update)
        update()
    })

    onBeforeUnmount(() => media?.removeEventListener('change', update))

    return enabled
}
