import { defineComponent, type PropType } from 'vue'

import { AppImage } from '~/components/ui/app-image/app-image'
import { Reveal } from '~/components/ui/reveal/reveal'
import type { TProjectImage } from '~/types/project'

import s from './project-gallery.module.css'

export const ProjectGallery = defineComponent({
    name: 'ProjectGallery',

    props: {
        title: {
            type: String,
            required: true,
        },
        images: {
            type: Array as PropType<TProjectImage[]>,
            required: true,
        },
    },

    setup(props) {
        return () => (
            <div class={s.root}>
                {props.images.map((image, index) => (
                    <Reveal tag="figure" class={s.item} key={image.src} effect="fade">
                        <AppImage
                            src={image.src}
                            width={image.width}
                            height={image.height}
                            alt={`${props.title}, кадр ${index + 1}`}
                        />
                    </Reveal>
                ))}
            </div>
        )
    },
})
