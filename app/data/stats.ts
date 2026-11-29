import type { TStat } from '~/types/stat'
import { COMPANY } from './company'

export const STATS: TStat[] = [
    { id: 'years', value: String(COMPANY.founded), label: 'Год основания' },
    { id: 'projects', value: '48', label: 'Проектов бюро' },
    { id: 'cities', value: '6', label: 'Городов' },
    { id: 'area', value: '18 000', label: 'Реализовано, м²' },
]
