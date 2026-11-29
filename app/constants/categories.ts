import type { TInquiryTopic } from '#shared/types/inquiry'
import type { TProjectCategory } from '~/types/project'

export const CATEGORY_LABELS: Record<TProjectCategory, string> = {
    architecture: 'Архитектура',
    interior: 'Интерьер',
    commercial: 'Общественные пространства',
}

export const INQUIRY_TOPIC_LABELS: Record<TInquiryTopic, string> = {
    ...CATEGORY_LABELS,
    other: 'Другое',
}

export const PROJECT_CATEGORIES: TProjectCategory[] = [
    'architecture',
    'interior',
    'commercial',
]
