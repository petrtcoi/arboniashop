import { ColorOrigin } from '../models/colorOrigin.model'
import { ConnectionOrigin } from '../models/connectionOrigin.model'
import { ModelOrigin } from '../models/modelOrigin.model'

import { getSectionPagePrice } from './sectionPages'

/**
 * Логика страницы /podbor (без React). Формула и поправки — те же, что в калькуляторе статьи
 * /articles/arbonia-2180-po-ploshadi: 100 Вт на м² × max(0.8; высота / 2.7) × поправка комнаты.
 */
export const BASE_WATT_PER_M2 = 100
export const BASE_CEILING_HEIGHT = 2.7

export type RoomType = 'normal' | 'corner' | 'insulated'
export type DeltaT = 50 | 60
export type Placement = 'window' | 'vertical'

export const ROOM_OPTIONS: { value: RoomType; label: string; coef: number }[] = [
	{ value: 'normal', label: 'Обычная', coef: 1.0 },
	{ value: 'corner', label: 'Угловая или старые окна', coef: 1.1 },
	{ value: 'insulated', label: 'Хорошо утеплённая', coef: 0.9 },
]

export const DELTA_T_OPTIONS: { value: DeltaT; label: string }[] = [
	{ value: 60, label: 'ΔT 60 °C (режим 85/75/20)' },
	{ value: 50, label: 'ΔT 50 °C (режим 75/65/20)' },
]

export const PLACEMENT_OPTIONS: { value: Placement; label: string; series: string[] }[] = [
	{ value: 'window', label: 'Под окно', series: ['2050', '2057', '3050', '3057', '3030', '3037', '2030'] },
	{ value: 'vertical', label: 'Вертикальный на стену', series: ['2180', '3180'] },
]

export const DEFAULT_AREA = 15
export const DEFAULT_CEILING = 2.7
export const DEFAULT_DELTA_T: DeltaT = 60
export const DEFAULT_ROOM: RoomType = 'normal'
export const DEFAULT_PLACEMENT: Placement = 'window'

export const DEFAULT_COLOR_ID = '9016'
export const DEFAULT_CONNECTION_ID = '12-34'

/** Число из поля ввода: запятая или точка; пустое или неположительное — запасное значение. */
export function parsePositive(value: string, fallback: number): number {
	const parsed = Number(String(value).trim().replace(',', '.'))
	if (!Number.isFinite(parsed) || parsed <= 0) return fallback
	return parsed
}

export function getRequiredPower(area: number, ceiling: number, room: RoomType): number {
	const heightCoef = Math.max(0.8, ceiling / BASE_CEILING_HEIGHT)
	const roomCoef = ROOM_OPTIONS.find(item => item.value === room)?.coef ?? 1
	return Math.round(area * BASE_WATT_PER_M2 * heightCoef * roomCoef)
}

export type PodborData = {
	models: ModelOrigin[]
	colors: ColorOrigin[]
	connections: ConnectionOrigin[]
}

export function getStockSections(model: ModelOrigin): number[] {
	return (model.inStockSections || '')
		.split(',')
		.map(item => Number(item.trim()))
		.filter(item => Number.isFinite(item) && item > 0)
		.sort((a, b) => a - b)
}

export function getSeriesCode(modelId: string): string {
	return modelId.split('-')[0]
}

export type PodborOffer = {
	series: string
	model: ModelOrigin
	color: ColorOrigin
	connection: ConnectionOrigin
	/** Складские варианты этой серии (цвет и подключение), белый боковой первым. */
	variantIds: string[]
	sections: number
	power: number
	length: number
	price: number
	enough: boolean
}

function variantRank(model: ModelOrigin): number {
	const color = model.color === DEFAULT_COLOR_ID ? 0 : 2
	const connection = model.connection === DEFAULT_CONNECTION_ID ? 0 : 1
	return color + connection
}

/** Складские варианты серии: белый боковой первым, дальше по цвету и подключению. */
export function getSeriesVariants(models: ModelOrigin[], series: string): ModelOrigin[] {
	return models
		.filter(model => model.inStock === 'true' && getSeriesCode(model.id) === series && getStockSections(model).length > 0)
		.sort((a, b) => variantRank(a) - variantRank(b) || a.id.localeCompare(b.id))
}

/** Предложение по выбранному варианту: наименьшее складское число секций с мощностью не ниже нужной. */
export function buildOffer(
	data: PodborData,
	series: string,
	variantId: string | undefined,
	deltaT: DeltaT,
	requiredPower: number,
): PodborOffer | null {
	const variants = getSeriesVariants(data.models, series)
	if (variants.length === 0) return null
	const model = variants.find(item => item.id === variantId) || variants[0]
	const color = data.colors.find(item => item.id === model.color)
	const connection = data.connections.find(item => item.id === model.connection)
	if (!color || !connection) return null

	const sectionPower = +(deltaT === 50 ? model.dt50 : model.dt60)
	const stock = getStockSections(model)
	const suitable = stock.find(count => Math.floor(sectionPower * count) >= requiredPower)
	const sections = suitable ?? stock[stock.length - 1]
	const price = getSectionPagePrice({ model, color, connection, sectionQnty: sections })

	return {
		series,
		model,
		color,
		connection,
		variantIds: variants.map(item => item.id),
		sections,
		power: Math.floor(sectionPower * sections),
		length: +model.lengthSection * sections + 26,
		price,
		enough: suitable !== undefined,
	}
}

/** Список складских позиций выбранного места установки: сначала подходящие по мощности, по цене. */
export function buildOffers(
	data: PodborData,
	placement: Placement,
	selectedVariants: Record<string, string>,
	deltaT: DeltaT,
	requiredPower: number,
): PodborOffer[] {
	const series = PLACEMENT_OPTIONS.find(item => item.value === placement)?.series ?? []
	const offers: PodborOffer[] = []
	for (const code of series) {
		const offer = buildOffer(data, code, selectedVariants[code], deltaT, requiredPower)
		if (offer) offers.push(offer)
	}
	return offers.sort((a, b) => Number(b.enough) - Number(a.enough) || a.price - b.price)
}

export const NOT_ENOUGH_TEXT = 'Одного радиатора не хватит — поставьте два или выберите модель мощнее'
