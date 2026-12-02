import { ColorOrigin } from '../models/colorOrigin.model'
import { ConnectionOrigin } from '../models/connectionOrigin.model'
import { ModelOrigin } from '../models/modelOrigin.model'

import calcRadiatorCost from './calcRadiatorCost'
import formatPrice from './formatPrice'
import { PRICE_RATE, pluralSections } from './getPriceFrom'

/** Страницы /models/<id>/<число секций> открыты для индексации только для серий 2180 и 3180. */
export function isIndexableSectionModel(modelId: string): boolean {
	return modelId.startsWith('2180-') || modelId.startsWith('3180-')
}

const COLOR_LABELS: Record<string, string> = {
	'9016': 'белый RAL 9016',
	'7016': 'антрацит RAL 7016',
	sf3: 'Anthrazit metallic SF-3',
	'9005': 'чёрный матовый RAL 9005',
}

const CONNECTION_LABELS: Record<string, string> = {
	'12-34': 'боковое подключение',
	'69tvv': 'нижнее подключение №69 ТВВ',
}

export function getSectionColorLabel(color: ColorOrigin): string {
	return COLOR_LABELS[color.id] || color.nameShort
}

export function getSectionConnectionLabel(connection: ConnectionOrigin): string {
	return CONNECTION_LABELS[connection.id] || connection.nameShort
}

type SectionPageInput = {
	model: ModelOrigin
	color: ColorOrigin
	connection: ConnectionOrigin
	sectionQnty: number
}

/** Итоговая цена, которую показывает страница (со скидкой, без кронштейнов). */
export function getSectionPagePrice({ model, color, connection, sectionQnty }: SectionPageInput): number {
	return calcRadiatorCost({ model, color, connection, sectionQnty, currencyRate: PRICE_RATE }).price.noConsole
}

/** Title, description и H1 страниц серий 2180 и 3180 по числу секций. */
export function buildSectionPageMeta(input: SectionPageInput): { title: string; description: string; h1: string } {
	const { model, color, connection, sectionQnty } = input
	const sectionsTwoDigits = sectionQnty < 10 ? `0${sectionQnty}` : `${sectionQnty}`
	const colorLabel = getSectionColorLabel(color)
	const connectionLabel = getSectionConnectionLabel(connection)
	const price = getSectionPagePrice(input)
	const availability = model.inStock === 'true' ? 'в наличии' : 'под заказ'
	const power = Math.floor(+model.dt60 * sectionQnty)
	const connectionSentence =
		connection.id === '69tvv' ? 'Нижнее подключение №69 со встроенным термовентилем.' : 'Боковое подключение 3/4".'

	return {
		title: `Arbonia ${model.nameShort}/${sectionsTwoDigits} ${colorLabel}, ${connectionLabel} — ${formatPrice(price)} ₽, ${availability}`,
		description: `Вертикальный радиатор Arbonia (Арбония) ${model.nameShort}, ${sectionQnty} ${pluralSections(sectionQnty)}: высота ${model.height} мм, глубина ${model.width} мм, ${power} Вт при ΔT 60 °C. ${connectionSentence} Доставка по Москве и СПб до 2 рабочих дней, по России — транспортной компанией. Гарантия 10 лет.`,
		h1: `Радиатор Arbonia ${model.nameShort}/${sectionsTwoDigits}, ${colorLabel}, ${connectionLabel}`,
	}
}
