import { Box, Button, Typography } from '@mui/material'
import React, { createContext, useContext } from 'react'

import { reachGoal } from '../../utils/metrika'

export type ArticleStripItem = {
	series: string
	name: string
	href: string
	image: string
	imageAlt: string
	description: string
	/** «от 14 247 ₽ за 4 секции» или null, если складской цены нет. */
	price: string | null
}

export type ArticleStripData = {
	slug: string
	/** Показывать компактную версию после первого раздела статьи. */
	compact: boolean
	items: ArticleStripItem[]
}

/** Данные блока для текущей статьи: кладутся в контекст в pages/_app.tsx. */
export const ArticleStripContext = createContext<ArticleStripData | null>(null)

const onProductClick = () => reachGoal('article_product_click')

const columns = (count: number) => ({ xs: '1fr', sm: `repeat(${Math.min(Math.max(count, 1), 3)}, minmax(0, 1fr))` })

type FullProps = { data: ArticleStripData }

/** Полный блок в конце статьи: карточки с описанием, ценой и кнопкой. */
export const ArticleProductStrip: React.FC<FullProps> = ({ data }) => {
	if (!data.items.length) return null
	return (
		<Box
			component='section'
			aria-label='Радиаторы Arbonia в наличии'
			sx={{ maxWidth: '960px', marginX: 'auto', marginTop: '56px', paddingX: { xs: '16px', md: '24px' } }}
		>
			<Typography
				component='h2'
				variant='h5'
				sx={{ marginBottom: '16px' }}
			>
				Радиаторы Arbonia в наличии
			</Typography>
			<Box sx={{ display: 'grid', gridTemplateColumns: columns(data.items.length), gap: '16px' }}>
				{data.items.map(item => (
					<Box
						key={item.series}
						sx={{
							display: 'flex',
							flexDirection: 'column',
							padding: '14px',
							border: '1px solid #e5e5e5',
							borderRadius: '12px',
							backgroundColor: '#ffffff',
						}}
					>
						<a
							href={item.href}
							onClick={onProductClick}
							style={{ textDecoration: 'none', color: '#333333' }}
						>
							<Box sx={{ textAlign: 'center' }}>
								<img
									src={item.image}
									alt={item.imageAlt}
									width={160}
									height={160}
									loading='lazy'
									style={{ width: '160px', height: '160px', objectFit: 'contain' }}
								/>
							</Box>
						</a>
						<Typography
							component='h3'
							sx={{ marginTop: '10px', fontSize: '16px', fontWeight: 600, color: '#333333' }}
						>
							{item.name}
						</Typography>
						<Typography sx={{ marginTop: '4px', fontSize: '13px', lineHeight: '18px', color: '#555555' }}>
							{item.description}
						</Typography>
						{item.price && (
							<Typography sx={{ marginTop: '8px', fontSize: '15px', fontWeight: 600, color: '#333333' }}>
								{item.price}
							</Typography>
						)}
						<Box sx={{ marginTop: 'auto', paddingTop: '12px' }}>
							<Button
								component='a'
								href={item.href}
								onClick={onProductClick}
								variant='contained'
								fullWidth
								sx={{
									backgroundColor: '#ef7d00',
									borderRadius: '10px',
									textTransform: 'none',
									'&:hover': { backgroundColor: '#cf6d00' },
								}}
							>
								Смотреть размеры и цены
							</Button>
						</Box>
					</Box>
				))}
			</Box>
			<Typography sx={{ marginTop: '16px', fontSize: '14px', lineHeight: '20px', color: '#333333' }}>
				Не знаете, сколько секций нужно? Пришлите размеры окна и площадь комнаты — подберём и посчитаем цену.{' '}
				<a
					href='/request'
					style={{ color: '#1976D2' }}
				>
					Отправить запрос
				</a>
				{' '}
				<a
					href='/podbor'
					style={{ color: '#1976D2' }}
				>
					Подобрать по площади
				</a>
			</Typography>
		</Box>
	)
}

/** Компактная версия: один ряд, без описаний. Только блоки div и span, чтобы стили статьи не меняли вид. */
export const ArticleProductStripCompact: React.FC<FullProps> = ({ data }) => {
	if (!data.items.length) return null
	return (
		<Box
			component='div'
			sx={{ marginY: '32px', padding: '12px', border: '1px solid #e5e5e5', borderRadius: '12px', backgroundColor: '#fafafa' }}
		>
			<Box
				component='div'
				sx={{ marginBottom: '8px', fontSize: '14px', lineHeight: '20px', fontWeight: 600, color: '#333333' }}
			>
				Радиаторы Arbonia в наличии
			</Box>
			<Box sx={{ display: 'grid', gridTemplateColumns: columns(data.items.length), gap: '10px' }}>
				{data.items.map(item => (
					<a
						key={item.series}
						href={item.href}
						onClick={onProductClick}
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: '10px',
							padding: '8px',
							border: '1px solid #e5e5e5',
							borderRadius: '8px',
							backgroundColor: '#ffffff',
							textDecoration: 'none',
						}}
					>
						<img
							src={item.image}
							alt={item.imageAlt}
							width={56}
							height={56}
							loading='lazy'
							style={{ width: '56px', height: '56px', objectFit: 'contain', flexShrink: 0 }}
						/>
						<span style={{ display: 'block', color: '#333333', fontSize: '14px', lineHeight: '18px' }}>
							<span style={{ display: 'block', fontWeight: 600 }}>{item.name}</span>
							{item.price && <span style={{ display: 'block', fontSize: '13px' }}>{item.price}</span>}
						</span>
					</a>
				))}
			</Box>
		</Box>
	)
}

/** Вставляется внутрь статьи после первого раздела; показывается только в статьях из списка COMPACT_STRIP_SLUGS. */
export const ArticleStripCompactSlot: React.FC = () => {
	const data = useContext(ArticleStripContext)
	if (!data || !data.compact) return null
	return <ArticleProductStripCompact data={data} />
}

export default ArticleProductStrip
