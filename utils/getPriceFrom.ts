import { ColorOrigin } from '../models/colorOrigin.model'
import { ConnectionOrigin } from '../models/connectionOrigin.model'
import { ModelOrigin } from '../models/modelOrigin.model'
import { DISCOUNT } from '../variables/currency'
import calcRadiatorCost from './calcRadiatorCost'
import formatPrice from './formatPrice'

/** Курс, с которым считает цены клиент (useGetCurrency): постоянный, поэтому SSR-title совпадает с ценой на странице. */
export const DEFAULT_CURRENCY_RATE = 104.54
export const PRICE_RATE = DEFAULT_CURRENCY_RATE * DISCOUNT

function stockSections(model: ModelOrigin): number[] {
	return (model.inStockSections || '')
		.split(',')
		.map(item => Number(item.trim()))
		.filter(item => Number.isFinite(item) && item > 0)
}

/** Складское исполнение с минимальным числом секций: цена и число секций — как первая строка таблицы ModelBlock. */
export type StockOffer = { price: number; sections: number }

export function getStockModelOffer(model: ModelOrigin, colors: ColorOrigin[], connections: ConnectionOrigin[]): StockOffer | null {
	const color = colors.find(item => item.id === model.color)
	const connection = connections.find(item => item.id === model.connection)
	const sections = stockSections(model)
	if (!color || !connection || sections.length === 0) return null
	const minSections = Math.min(...sections)
	const price = calcRadiatorCost({ model, color, connection, sectionQnty: minSections, currencyRate: PRICE_RATE }).price.noConsole
	return Number.isFinite(price) && price > 0 ? { price, sections: minSections } : null
}

/** Цена складского исполнения при минимальном складском числе секций. */
export function getStockModelPrice(model: ModelOrigin, colors: ColorOrigin[], connections: ConnectionOrigin[]): number | null {
	return getStockModelOffer(model, colors, connections)?.price ?? null
}

type StockSelection = {
	models: ModelOrigin[]
	colors: ColorOrigin[]
	connections: ConnectionOrigin[]
	ids?: string[]
	familyCodes?: string[]
}

/** Минимальная цена среди складских исполнений и число секций именно этой позиции: по списку id или по коду серии (`2050` → `2050-*`). */
export function getStockOfferFrom({ models, colors, connections, ids, familyCodes }: StockSelection): StockOffer | null {
	const selected = models.filter(model =>
		model.inStock === 'true' &&
		((ids && ids.includes(model.id)) || (familyCodes && familyCodes.some(code => model.id.startsWith(`${code}-`)))),
	)
	let best: StockOffer | null = null
	for (const model of selected) {
		const offer = getStockModelOffer(model, colors, connections)
		if (offer && (best === null || offer.price < best.price)) best = offer
	}
	return best
}

/** Минимальная цена среди складских исполнений: по списку id или по коду серии (`2050` → `2050-*`). */
export function getStockPriceFrom(selection: StockSelection): number | null {
	return getStockOfferFrom(selection)?.price ?? null
}

export function formatPriceFrom(value: number) {
	return `${formatPrice(value)} ₽`
}

/** «секцию» / «секции» / «секций» для числа. */
export function pluralSections(count: number): string {
	const mod10 = count % 10
	const mod100 = count % 100
	if (mod10 === 1 && mod100 !== 11) return 'секцию'
	if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'секции'
	return 'секций'
}

/** «от 14 247 ₽ за 4 секции» */
export function formatOfferFrom(offer: StockOffer): string {
	return `от ${formatPriceFrom(offer.price)} за ${offer.sections} ${pluralSections(offer.sections)}`
}

const TITLE_MAX_LENGTH = 85

/** Заголовок «<префикс> — <описание>: от N ₽ за M секций»; если длиннее ~85 знаков, берёт короткое описание. */
export function buildFromTitle(prefix: string, middle: string, shortMiddle: string, offer: StockOffer): string {
	const tail = formatOfferFrom(offer)
	const full = `${prefix} — ${middle}: ${tail}`
	return full.length <= TITLE_MAX_LENGTH ? full : `${prefix} — ${shortMiddle}: ${tail}`
}

/** Заголовок каталожной страницы: «<название> — от N ₽ за M секций». */
export function buildCatalogTitle(base: string, offer: StockOffer): string {
	return `${base} — ${formatOfferFrom(offer)}`
}
