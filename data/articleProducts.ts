// Какие складские серии показывать в блоке «Радиаторы Arbonia в наличии» в конце статьи.
// Ключ — slug статьи (pages/articles/<slug>), значение — коды серий по порядку показа.

export type StripSeriesCode = '2180' | '3180' | '3057' | '3050' | '3030' | '3037' | '2030'

export const DEFAULT_ARTICLE_SERIES: StripSeriesCode[] = ['2180', '3057', '3030']

const COLOR_ARTICLE_SERIES: StripSeriesCode[] = ['2180', '3180']
const LOW_ARTICLE_SERIES: StripSeriesCode[] = ['3030', '3037', '2030']
const HIGH_ARTICLE_SERIES: StripSeriesCode[] = ['2180', '3180']
const THERMO_ARTICLE_SERIES: StripSeriesCode[] = ['2180', '3057']

export const ARTICLE_PRODUCTS: Record<string, StripSeriesCode[]> = {
	'ral-9016-pochemu-vybirayut-arkhitektory': ['2180', '3057'],
	'gde-razmestit-radiator-otopleniya': ['3057', '3050', '3030'],
	connections: ['2180', '3180', '3057'],
	'radiator-pod-nizkiy-podokonnik': LOW_ARTICLE_SERIES,
	panorama: LOW_ARTICLE_SERIES,
	'low-models': LOW_ARTICLE_SERIES,
	'montazh-vysokih-radiatorov-arbonia-instrukciya': HIGH_ARTICLE_SERIES,
	'vertical-radiator-power': HIGH_ARTICLE_SERIES,
	'arbonia-2180-po-ploshadi': HIGH_ARTICLE_SERIES,
	'high-arbonia': HIGH_ARTICLE_SERIES,
	'montazh-arbonia-2180-na-gkl': HIGH_ARTICLE_SERIES,
	'radiator-postoyanno-vyklyuchaetsya': THERMO_ARTICLE_SERIES,
	termostat: THERMO_ARTICLE_SERIES,
	'tsvet-radiatorov-v-interiere': COLOR_ARTICLE_SERIES,
	'kak-vybrat-cvet-radiatora-pod-interer': COLOR_ARTICLE_SERIES,
	'chernyy-radiator-arbonia': COLOR_ARTICLE_SERIES,
	'belye-radiatory-v-temnom-interiere': COLOR_ARTICLE_SERIES,
}

/** Статьи про цвет: в описании карточек указываем цвета в наличии. */
export const COLOR_ARTICLE_SLUGS: string[] = [
	'tsvet-radiatorov-v-interiere',
	'kak-vybrat-cvet-radiatora-pod-interer',
	'chernyy-radiator-arbonia',
	'belye-radiatory-v-temnom-interiere',
]

/** Статьи, где после первого раздела вставляется компактная версия блока. */
export const COMPACT_STRIP_SLUGS: string[] = [
	'ral-9016-pochemu-vybirayut-arkhitektory',
	'gde-razmestit-radiator-otopleniya',
	'connections',
	'radiator-postoyanno-vyklyuchaetsya',
	'montazh-vysokih-radiatorov-arbonia-instrukciya',
	'vertical-radiator-power',
	'radiator-pod-nizkiy-podokonnik',
]

export function getArticleSeries(slug: string): StripSeriesCode[] {
	return ARTICLE_PRODUCTS[slug] || DEFAULT_ARTICLE_SERIES
}
