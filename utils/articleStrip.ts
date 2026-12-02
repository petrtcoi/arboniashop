import getColorsData from '../api_utils/getColorsData'
import getConnectionsData from '../api_utils/getConnectionsData'
import getModelsData from '../api_utils/getModelsData'
import type { ArticleStripData, ArticleStripItem } from '../components/articles/ArticleProductStrip'
import { COLOR_ARTICLE_SLUGS, COMPACT_STRIP_SLUGS, StripSeriesCode, getArticleSeries } from '../data/articleProducts'
import { formatOfferFrom, getStockOfferFrom } from './getPriceFrom'

type SeriesCard = {
	name: string
	/** Страница, куда ведёт карточка: хаб серии или складской вариант, если хаба с ценой нет. */
	href: string
	image: string
	description: string
	/** Описание для статей про цвет. */
	colorDescription?: string
}

// Изображения те же, что в блоке «Лидеры продаж» на главной (components/pageMain/bestsellers.tsx).
// У 3037 и 2030 на главной карточек нет — берутся главные изображения складских позиций.
const SERIES_CARDS: Record<StripSeriesCode, SeriesCard> = {
	'2180': {
		name: 'Arbonia 2180',
		href: '/models/2180',
		image: '/images/models/2180-0.jpeg',
		description: 'Вертикальный 2-трубчатый, высота 180 см',
		colorDescription: 'Вертикальный 2-трубчатый, 180 см. Цвета: белый, антрацит, чёрный',
	},
	'3180': {
		name: 'Arbonia 3180',
		href: '/models/3180',
		image: '/images/models/3057-2.jpeg',
		description: 'Вертикальный 3-трубчатый, высота 180 см',
		colorDescription: 'Вертикальный 3-трубчатый, 180 см. Цвета: белый, антрацит',
	},
	'3057': {
		name: 'Arbonia 3057',
		href: '/models/3057',
		image: '/images/models/3057-0.jpeg',
		description: '3-трубчатый, высота 57 см',
	},
	'3050': {
		name: 'Arbonia 3050',
		href: '/models/3050',
		image: '/images/models/3057-3.jpeg',
		description: '3-трубчатый, высота 50 см',
	},
	'3030': {
		name: 'Arbonia 3030',
		href: '/models/3030',
		image: '/images/models/3030-0.jpeg',
		description: 'Низкий 3-трубчатый, высота 30 см',
	},
	'3037': {
		name: 'Arbonia 3037',
		href: '/models/3037-9016-12',
		image: '/images/models/3030-12.jpeg',
		description: 'Низкий 3-трубчатый, высота 37 см',
	},
	'2030': {
		name: 'Arbonia 2030',
		href: '/models/2030-9016-12',
		image: '/images/models/2030.png',
		description: 'Низкий 2-трубчатый, высота 30 см',
	},
}

export async function buildArticleStrip(slug: string): Promise<ArticleStripData> {
	const [models, colors, connections] = await Promise.all([getModelsData(), getColorsData(), getConnectionsData()])
	const isColorArticle = COLOR_ARTICLE_SLUGS.includes(slug)

	const items: ArticleStripItem[] = getArticleSeries(slug).map(code => {
		const card = SERIES_CARDS[code]
		const offer = getStockOfferFrom({ models, colors, connections, familyCodes: [code] })
		return {
			series: code,
			name: card.name,
			href: card.href,
			image: card.image,
			imageAlt: `Трубчатый радиатор ${card.name}`,
			description: isColorArticle && card.colorDescription ? card.colorDescription : card.description,
			price: offer ? formatOfferFrom(offer) : null,
		}
	})

	return { slug, compact: COMPACT_STRIP_SLUGS.includes(slug), items }
}

/** Общий getStaticProps статьи: кладёт данные блока товаров в pageProps.articleStrip (рендерится в pages/_app.tsx). */
export const getArticleStaticProps = (slug: string) => async () => ({
	props: { articleStrip: await buildArticleStrip(slug) },
})
