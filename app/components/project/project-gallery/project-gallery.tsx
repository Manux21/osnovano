import { computed, defineComponent, type PropType } from 'vue'

import { AppImage } from '~/components/ui/app-image/app-image'
import { Reveal } from '~/components/ui/reveal/reveal'
import type { TProjectGalleryImage } from '~/types/project'

import s from './project-gallery.module.css'

type GalleryFrame = TProjectGalleryImage & { index: number, ratio: number }

const WIDE_FRAME_RATIO = 1.7

export const ProjectGallery = defineComponent({
    name: 'ProjectGallery',

    props: {
        title: {
            type: String,
            required: true,
        },
        images: {
            type: Array as PropType<TProjectGalleryImage[]>,
            required: true,
        },
    },

    setup(props) {
        const rows = computed(() => {
            const galleryRows: GalleryFrame[][] = []

            props.images.forEach((image, index) => {
                const frame = { ...image, index, ratio: image.width / image.height }
                const previousRow = galleryRows.at(-1)

                if (previousRow?.length === 1 && previousRow[0].ratio < WIDE_FRAME_RATIO && frame.ratio < WIDE_FRAME_RATIO) {
                    previousRow.push(frame)
                } else {
                    galleryRows.push([frame])
                }
            })

            return galleryRows
        })

        return () => (
            <div class={s.root}>
                {rows.value.map((row) => (
                    <div
                        class={s.row}
                        key={row[0].src}
                        data-pair={row.length === 2 || undefined}
                        data-full={(row.length === 1 && (row[0].wide || row[0].ratio >= WIDE_FRAME_RATIO)) ? true : undefined}
                        style={{
                            '--row-columns': row.map((image) => `minmax(0, ${image.ratio}fr)`).join(' '),
                            '--row-ratio': row.reduce((total, image) => total + image.ratio, 0),
                        }}
                    >
                        {row.map((image) => (
                            <Reveal
                                tag="figure"
                                class={s.item}
                                key={image.src}
                                effect="fade"
                                style={{ '--frame-ratio': image.ratio }}
                            >
                                <AppImage
                                    src={image.src}
                                    width={image.width}
                                    height={image.height}
                                    alt={`${props.title}, кадр ${image.index + 1}`}
                                    pictureSource={image.wide && { ...image.wide, media: '(min-width: 800px)' }}
                                />
                            </Reveal>
                        ))}
                    </div>
                ))}
            </div>
        )
    },
})
