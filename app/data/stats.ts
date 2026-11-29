import type { TStat } from '~/types/stat'
import { COMPANY } from './company'

export const STATS: TStat[] = [
    { id: 'years', value: String(COMPANY.founded), label: 'год основания' },
    { id: 'projects', value: '48', label: 'проектов бюро' },
    { id: 'cities', value: '6', label: 'городов' },
    { id: 'area', value: '18 000', label: 'м² реализовано' },
]
