import ProductMetadata from '../../components/seo/ProductMetadata'
import { buildFromTitle, getStockOfferFrom } from '../../utils/getPriceFrom'
import Link from 'next/link'
import React, { useRef } from 'react'

import { Box, Grid, Typography } from '@mui/material'

import Hero from '../../components/hero/hero'
import ModelBlock from '../../components/modelBlock/modelBlock'
import PageHeader from '../../components/pageHeader/pageHeader'

import { SetComponentProps } from '../../models/setComponentProps.model'

import getColorsData from '../../api_utils/getColorsData'
import getConnectionsData from '../../api_utils/getConnectionsData'
import getModelsData from '../../api_utils/getModelsData'
import DownloadsBlock from '../../components/pageModels/downloadsBlock'
import ImagesOtherList from '../../components/pageModels/imagesOtherList'
import RadiatorAllOptions from '../../components/pageModels/radiatorAllOptions'
import RadiatorInCartList from '../../components/pageModels/radiatorInCartList'
import PageTitle from '../../components/pageTitle/pageTitle'
import { ColorOrigin } from '../../models/colorOrigin.model'
import { ConnectionOrigin } from '../../models/connectionOrigin.model'
import { ModelOrigin } from '../../models/modelOrigin.model'
import * as styles from '../../styles/styles'
import global from '../../variables/global'

type Props = {
	models: ModelOrigin[]
	colors: ColorOrigin[]
	connections: ConnectionOrigin[]
}

const Model3057: React.FC<SetComponentProps> = ({ models, colors, connections }: Props) => {
	const refLateral = useRef<HTMLElement>(null)
	const refBottom = useRef<HTMLElement>(null)
	const refOrder = useRef<HTMLElement>(null)

	const model = models.find(model => model.id === '3057')
	if (!model) return null

	const offer = getStockOfferFrom({ models, colors, connections, familyCodes: ['3057'] })
	return (
        <Box
			itemScope
			itemType='https://schema.org/ProductModel'
		>
            <ProductMetadata description={`Стальной трубчатый радиатор Arbonia 3057: высота ${model.height} мм, глубина ${model.width} мм, боковое и нижнее подключение. Размеры, мощность и цены по числу секций.`} sku='3057' />
            <meta
				itemProp='name'
				content='Радиатор Arbonia 3057'
			/>
            <meta
				itemProp='countryOfOrigin'
				content='Чехия'
			/>
            <meta
				itemProp='material'
				content='Сталь'
			/>
            <PageHeader
				title={offer ? buildFromTitle('Arbonia (Арбония) 3057', 'радиатор 57 см, межосевое 500 мм', 'радиатор 57 см', offer) : 'Arbonia (Арбония) 3057 — радиатор 57 см, межосевое 500 мм: цены и наличие'}
				description='Трехтрубчатые радиаторы Arbonia 3057 в наличии (высота 57 см). Склады в Мск и СПб. Официальная гарантия 10 лет. Доставка по России.'
			/>
            <PageTitle
				header={'Специализированный магазин Arbonia в России'}
				subheader={'Купить стальной трубчатый радиатор Arbonia 3050'}
				breadcrumbs={[
					{ title: 'Главная', link: '/' },
					{ title: 'Радиаторы под окно', link: '/catalog/standard' },
					{ title: 'Arbonia 3057', link: '/models/3057' },
				]}
			/>
            <Hero
				imgPath={'/images/sliders/slide.jpeg'}
				header={'Радиаторы Arbonia 3057 '}
				subheader={'Трехтурбчатые радиаторы Arbonia высотой 57 см и межосевым расстоянием 50 см'}
			/>
            <Box sx={{ ...global.pagePadding, maxWidth: '1200px', margin: 'auto' }}>
				<Box
                    sx={{
                        marginBottom: '30px',
                        display: 'flex',
                        flexDirection: 'row',
                        gap: '15px',
                        flexWrap: 'wrap'
                    }}>
					<Box
						onClick={() => {
							if (!refLateral.current) return
							refLateral.current.scrollIntoView({
								behavior: 'smooth',
								block: 'start',
							})
						}}
					>
						<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
							Радиаторы Arbonia 3057 с боковым подключением
						</Typography>
					</Box>
					<Box
						onClick={() => {
							if (!refBottom.current) return
							refBottom.current.scrollIntoView({
								behavior: 'smooth',
								block: 'start',
							})
						}}
					>
						<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
							Радиаторы Arbonia 3057 с нижним подключением
						</Typography>
					</Box>
					<Box
						onClick={() => {
							if (!refOrder.current) return
							refOrder.current.scrollIntoView({
								behavior: 'smooth',
								block: 'start',
							})
						}}
					>
						<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>Arbonia 3057 под заказ</Typography>
					</Box>
				</Box>

				<Box sx={{
                    marginTop: '20px'
                }}>
					<Typography component='div' sx={{ ...styles.standardText }}>
						<p>
							Радиатор Arbonia 3057 - является наиболее универсальной моделью от Arbonia. С одной стороны, он обладает
							высокой тепловой мощностью в 73 Вт / секция (ΔT=60°). С другой, его толщина составляет всего 105 мм. При
							подборе радиатора взамен старых панельных или чугунных батарей, Arbonia 3057 должен быть вашим базовым
							вариантом. Еще одним преимуществом 3-трубчатого радиатора является более низкая стоимость по сравнению с
							более тонкими 2-трубчатыми радиаторами аналогичной мощности. Модель доступна в наличии с боковым и с
							нижним подключением.
						</p>
						<p>
							Если вас интересует радиатор меньшей глубины, то обратите внимание на аналогичную 2-трубчатую модель
							&#160;
							<a
								style={{ textDecoration: 'none' }}
								href='/models/2057-9016-12'
							>
								<Typography
									sx={{ ...styles.standardTextLinkUnderline }}
									component='span'
								>
									Arbonia 2057 с боковым подключением
								</Typography>
							</a>
							&#160;и&#160;
							<a
								style={{ textDecoration: 'none' }}
								href='/models/2057-9016-69tvv'
							>
								<Typography
									sx={{ ...styles.standardTextLinkUnderline }}
									component='span'
								>
									Arbonia 2057 с нижним подключением
								</Typography>
							</a>
							.
						</p>

						<h2 style={{ marginTop: '40px' }}>Технические характеристики радиаторов Arbonia 3057</h2>
						<p>
							<span style={{ ...styles.smallTextBold }}>Высота секции: 57 см.</span> Радиатор подходит для установки под
							стандартные окна (высота подоконника от 80 см). При боковом подключении он имеет межосевое расстояние 50
							см, поэтому возможна замена старых алюминиевых или чугунных батарей без переноса труб.
						</p>
						<p>
							<span style={{ ...styles.smallTextBold }}>Глубина секции: 105 мм.</span> Радиатор имеет стандартную
							глубину, сопоставимую с большинством современных моделей.
						</p>
						<p>
							<span style={{ ...styles.smallTextBold }}>Мощность секции: 58 Вт при ΔT50 и 73 Вт при ΔT60.</span> Число секций подбирают по нагрузке помещения и фактическому температурному режиму, затем проверяют длину корпуса и подключения.
						</p>
					</Typography>
				</Box>

				<Box sx={{ ...global.pagePadding, maxWidth: '900px', margin: 'auto' }}><Typography component='p' sx={styles.standardText}>По известной нагрузке воспользуйтесь <a href='/articles/arbonia-3057-skolko-sektsiy-dlina-moshchnost'>таблицей секций, мощности и длины Arbonia 3057</a>: в ней отдельно показан режим 55/45/20.</Typography></Box>

				{/* 3057 боковое*/}
				<Box
					ref={refLateral}
					sx={{
                        marginTop: '40px'
                    }}
				>
					<Typography component='div' sx={{ ...styles.standardText }}>
						<h2>Arbonia 3057 с боковым подключением</h2>
						<Grid
							container
							spacing={2}
						>
							<Grid
                                size={{
                                    xs: 12,
                                    md: 4
                                }}>
								<img
									itemProp='image'
									src='/images/models/3057-0.jpeg'
									alt='Белый трубчатый радиатор Arbonia 3057 RAL9016 с боковым подключением'
									style={{ maxWidth: '100%', height: 'auto' }}
									width={400}
									// height={400}
								/>
							</Grid>
							<Grid
                                size={{
                                    xs: 12,
                                    md: 8
                                }}>
								<p>
									Боковое подключение является универсальным, так как подходит для установки в домах с вертикальной
									разводкой труб, а также для установки в квартирах с разводкой труб по полу. В наличии поддерживаются
									модели с боковым подключением 3/4, подходящим для российских домов.
								</p>
								<p>
									Благодаря тому, что радиатор Arbonia 3057 имеет межосевое расстояние 50 см, вам не потребуется
									переносить трубы при замене старых чугунных или алюминиевых батарей, что является большим
									преимуществом. Касательно мощности: 2 секции Arbonia 3057 по габаритам и по мощности примерно
									соответствуют 1 секции чугунного радиатора.
								</p>
								<p>
									Стоит упомянуть, что данный вид подключения является базовым и поставляется без наценки. Поэтому,
									стоимость может стать дополнительным аргументом в пользу бокового подключения.
								</p>
							</Grid>
						</Grid>

						<ModelBlock
							title={''}
							description={''}
							onlyTable={true}
							model={models.find(x => x.id === '3057-9016-12') || models[0]}
							color={colors.find(x => x.id === '9016') || colors[0]}
							connection={connections.find(x => x.id === '12-34') || connections[0]}
						/>
					</Typography>
				</Box>

				{/* 3057 нижнее*/}
				<Box
					ref={refBottom}
					sx={{
                        marginTop: '80px'
                    }}
				>
					<Typography component='div' sx={{ ...styles.standardText }}>
						<h2>Радиатор Arbonia 3057 с нижним подключением</h2>
						<Grid
							container
							spacing={2}
						>
							<Grid
                                size={{
                                    xs: 12,
                                    md: 4
                                }}>
								<img
									src='/images/models/3057-4.jpeg'
									alt='Трубчатый радиатор Arbonia 3057 69 ТВВ'
									style={{ maxWidth: '100%', height: 'auto' }}
									width={400}
									// height={307}
								/>
							</Grid>
							<Grid
                                size={{
                                    xs: 12,
                                    md: 8
                                }}>
								<p>
									Нижнее подключение является стандартом для всех современных домов. Оно позволяет более свободно
									размещать радиаторы внутри помещения, исходя из ваших нужд, а не из расположения стояков отопления.
								</p>
								<p>
									В наличии поддерживаются радиаторы Arbonia 3057 с нижним подключением 69 ТВВ. Это одностороннее
									подключением слева или справа под стандартный узел с межосевым расстоянием 50 мм. Так как радиатор
									симметричный, то не имеет значения, с какой стороны требуется подключение. ТВВ означает, что в модели
									предусмотрен верхний термовентиль, отвечающий за автоматическую регулировку мощности радиатора. Для
									него подходит любой термостат с резьбой 30х1,5.
								</p>
							</Grid>
						</Grid>
						<ModelBlock
							title={''}
							description={''}
							onlyTable={true}
							model={models.find(x => x.id === '3057-9016-69tvv') || models[0]}
							color={colors.find(x => x.id === '9016') || colors[0]}
							connection={connections.find(x => x.id === '69tvv') || connections[0]}
						/>
					</Typography>
				</Box>

				<Box sx={{
                    marginTop: '50px'
                }}>
					<Typography sx={{ ...styles.standardText }}>
						Здесь мы отобразили все модели Arbonia 3057 доступные к покупке со склада. Если среди предложенных вариантов
						не нашлось нужного цвета, то через нас вы можете как заказать радиатор в нужном исполнении на заводе. Также
						доступна опция с&#160;
						<a
							style={{ textDecoration: 'none' }}
							href='/coloring'
						>
							<Typography
								sx={{ ...styles.standardTextRedLink }}
								component='span'
							>
								покраской белого радиатора Arbonia в любой цвет по шкале RAL
							</Typography>
						</a>
						&#160;на ваш выбор. Покраска производится на профессиональном оборудовании с сохранением официальной
						гарантии. Мы будем поддерживать список доступных вариантов в актуальном состоянии.
					</Typography>
				</Box>
				<Box
					ref={refOrder}
					sx={{
                        marginTop: '60px'
                    }}
				>
					<h2>Купит радиаторы Arbonia 3057 под заказ</h2>
					<Typography sx={{ ...styles.standardText }}>
						Если вы не нашли подходящего варианта из складской программы, то радиаторы Arbonia 3057 можно заказать на
						заводе в любом доступном исполнении.
					</Typography>
					<RadiatorAllOptions
						modelInit={model}
						connectionInit={connections[0]}
						colorInit={colors[0]}
						models={models}
						colors={colors}
						connections={connections}
					/>
					<RadiatorInCartList
						models={models}
						colors={colors}
						connections={connections}
					/>
				</Box>
				<Box sx={{
                    marginTop: '80px'
                }}>
					<h2>Дополнительные изображения стальных трубчатых радиаторов Arbonia 3057</h2>
					<ImagesOtherList imagesString={model.imagesOther || ''} />
				</Box>
				<Box sx={{
                    marginTop: '80px'
                }}>
					<h2>Документы для скачивания</h2>
					<DownloadsBlock />
				</Box>

				<Box sx={{
                    marginTop: '60px'
                }}>
					<Typography
						component='h2'
						variant='h5'
					>
						Полезные материалы
					</Typography>

					<ul>
						<li>
							<a
								style={{ textDecoration: 'none' }}
								href={`/articles/arbonia-3057`}
							>
								<Typography
									sx={{ ...styles.standardTextLinkUnderline }}
									component='span'
								>
									Замена чугунных радиаторов на Arbonia 3057
								</Typography>
							</a>
						</li>
						<li>
							<a
								style={{ textDecoration: 'none' }}
								href={`/articles/arbonia-3050-ili-3057-kakuyu-vysotu-vybrat`}
							>
								<Typography
									sx={{ ...styles.standardTextLinkUnderline }}
									component='span'
								>
									Arbonia 3050 или 3057 - какую высоту радиатора выбрать
								</Typography>
							</a>
						</li>
					</ul>
				</Box>
			</Box>
        </Box>
    );
}

export default Model3057

export async function getStaticProps(): Promise<{ props: Props }> {
	const models: ModelOrigin[] = await getModelsData()
	const colors: ColorOrigin[] = await getColorsData()
	const connections: ConnectionOrigin[] = await getConnectionsData()

	return {
		props: {
			models,
			colors,
			connections,
		},
	}
}
