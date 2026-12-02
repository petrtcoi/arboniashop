import ProductMetadata from '../../../components/seo/ProductMetadata'
import { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'

import { Box, Divider, Tab, Tabs, Typography } from '@mui/material'

import PageHeader from '../../../components/pageHeader/pageHeader'
import DownloadsBlock from '../../../components/pageModels/downloadsBlock'
import ImagesOtherList from '../../../components/pageModels/imagesOtherList'
import RadiatorInfo from '../../../components/pageRadiator/radiatorInfo'
import PageTitle from '../../../components/pageTitle/pageTitle'

import getColorsData from '../../../api_utils/getColorsData'
import getConnectionsData from '../../../api_utils/getConnectionsData'
import getModelsData from '../../../api_utils/getModelsData'

import { ColorOrigin } from '../../../models/colorOrigin.model'
import { ConnectionOrigin } from '../../../models/connectionOrigin.model'
import { ModelOrigin } from '../../../models/modelOrigin.model'

import GeneralTextAboutArboniaProps from '../../../components/generalTextAboutArbonia'
import global from '../../../variables/global'

import * as styles from '../../../styles/styles'

import { buildSectionPageMeta, isIndexableSectionModel } from '../../../utils/sectionPages'

type RadiatorProps = {
	model: ModelOrigin
	color: ColorOrigin
	connection: ConnectionOrigin
	sectionQnty: number
}

const Radiator: NextPage<RadiatorProps> = ({ model, color, connection, sectionQnty }) => {
	const [tab, setTab] = useState<string>('docs')
	const handleChangeTab = (event: React.SyntheticEvent, newTab: string) => {
		setTab(newTab)
	}

	const radiatorTitle = `Радиатор Arbonia ${model.nameShort}-${sectionQnty}, ${color.nameShort}, ${connection.nameShort}`

	// Серии 2180 и 3180 открыты для индексации, остальные — noindex с каноникалом на страницу модели
	const indexable = isIndexableSectionModel(model.id)
	const meta = indexable ? buildSectionPageMeta({ model, color, connection, sectionQnty }) : null
	const canonicalUrl = indexable
		? `https://arboniashop.ru/models/${model.id}/${sectionQnty}`
		: `https://arboniashop.ru/models/${model.id}`

	return (
        <Box
			itemScope
			itemType='https://schema.org/IndividualProduct'
		>
            <ProductMetadata description={`${radiatorTitle}: ${sectionQnty} секций, высота ${model.height} мм, глубина ${model.width} мм.`} sku={`${model.id}-${sectionQnty}`} />
            <Head><link key='canonical' rel='canonical' href={canonicalUrl} /></Head>
            <PageTitle
				header={'Специализированный магазин Arbonia в России'}
				subheader={'Доставка со складов в Москве и Санкт-Петербурге'}
				breadcrumbs={[
					{ title: 'Главная', link: '/' },
					{
						title: `Arbonia ${model.nameShort}`,
						link: `/models/${model.id}`,
					},
					{
						title: `${sectionQnty} секций`,
						link: `/models/${model.id}/${sectionQnty}`,
					},
				]}
			/>
            <Box sx={{ ...global.pagePadding, maxWidth: '1200px', margin: 'auto' }}>
				{/* Shit code! */}

				{model.id.startsWith('2180') && (
					<Box>
						<a
							style={{ textDecoration: 'none' }}
							href='/models/2180'
						>
							<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
								все складские модели Arbonia 2180
							</Typography>
						</a>
					</Box>
				)}

				{model.id.startsWith('2050') && (
					<Box>
						<a
							style={{ textDecoration: 'none' }}
							href='/models/2050'
						>
							<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
								все складские модели Arbonia 2050
							</Typography>
						</a>
					</Box>
				)}

				{model.id.startsWith('3030') && (
					<Box>
						<a
							style={{ textDecoration: 'none' }}
							href='/models/3030'
						>
							<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
								все складские модели Arbonia 3030
							</Typography>
						</a>
					</Box>
				)}

				{model.id.startsWith('2057') && (
					<Box>
						<a
							style={{ textDecoration: 'none' }}
							href='/models/2057'
						>
							<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
								все складские модели Arbonia 2057
							</Typography>
						</a>
					</Box>
				)}

				{model.id.startsWith('3180') && (
					<Box>
						<a
							style={{ textDecoration: 'none' }}
							href='/models/3180'
						>
							<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
								все складские модели Arbonia 3180
							</Typography>
						</a>
					</Box>
				)}

				{model.id.startsWith('3057') && (
					<Box>
						<a
							style={{ textDecoration: 'none' }}
							href='/models/3057'
						>
							<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
								все складские модели Arbonia 3057
							</Typography>
						</a>
					</Box>
				)}

				{model.id.startsWith('3050') && (
					<Box>
						<a
							style={{ textDecoration: 'none' }}
							href='/models/3050'
						>
							<Typography sx={{ ...styles.smallTextRedLink, cursor: 'pointer' }}>
								все складские модели Arbonia 3050
							</Typography>
						</a>
					</Box>
				)}
				{/* Shit code end */}
				<PageHeader
					title={
						meta
							? meta.title
							: `Радиатор Arbonia ${model.nameShort}-${sectionQnty} ${color.nameShort} ${connection.nameShort} — цена и мощность`
					}
					description={
						meta
							? meta.description
							: `Arbonia ${model.nameShort}-${sectionQnty}, ${model.nameShort[0]}-трубчатая модель, ${
									color.nameShort
								}, ${connection.nameShort}, ${model.height}x${model.width}x${
									parseInt(model.lengthSection) * sectionQnty + 26
								} мм. ${parseInt(model.dt60) * sectionQnty} Вт (при ΔT=60 °C). Цена, наличие и гарантия 10 лет.`
					}
					noindex={!indexable}
				/>
				<Box
                    sx={{
                        marginBottom: '50px',
                        marginTop: '20px'
                    }}>
					<Typography
						variant='h5'
						component='h1'
						gutterBottom
						itemProp='name'
						sx={{
                            textAlign: 'center'
                        }}
					>
						{meta ? meta.h1 : radiatorTitle}
					</Typography>
				</Box>
				<RadiatorInfo
					model={model}
					color={color}
					connection={connection}
					sectionQnty={sectionQnty}
					showConsolesNote={indexable}
				/>
				<Box sx={{
                    marginTop: '40px'
                }}>
					<Divider variant='middle' />
				</Box>
				{/* ВКЛАДКИ С ИНФОРМАЦИЕЙ */}
				<Box
                    sx={{
                        marginTop: '20px',
                        marginBottom: '40px'
                    }}>
					<Tabs
						value={tab}
						onChange={handleChangeTab}
					>
						{model.imagesOther && (
							<Tab
								label='Изображения'
								value='images'
								sx={styles.smallText}
							/>
						)}
						<Tab
							label='Документы'
							value='docs'
							sx={styles.smallText}
						/>
					</Tabs>
				</Box>
				{tab === 'images' && model.imagesOther && (
					<Box>
						<Typography
							variant='h4'
							component='h2'
							sx={{
                                marginBottom: '20px'
                            }}
						>
							Дополнительные изображения
						</Typography>
						<ImagesOtherList imagesString={model.imagesOther} />
					</Box>
				)}
				{tab === 'docs' && (
					<Box>
						<Typography
							variant='h4'
							component='h2'
							sx={{
                                marginBottom: '20px'
                            }}
						>
							Документы для скачивания
						</Typography>
						<DownloadsBlock />
					</Box>
				)}
				<GeneralTextAboutArboniaProps />
			</Box>
        </Box>
    );
}

export default Radiator

export async function getStaticProps(context: { params: { id: string; sections: string } }) {
	const modelId = context.params.id
	const sectionQnty = +context.params.sections

	const models: ModelOrigin[] = await getModelsData()
	const colors: ColorOrigin[] = await getColorsData()
	const connections: ConnectionOrigin[] = await getConnectionsData()

	const model = models.find(x => x.id === modelId) || models[0]
	const colorId = model.color || colors[0]
	const connectionId = model.connection || connections[0]

	const color = colors.find(x => x.id === colorId) || colors[0]
	const connection = connections.find(x => x.id === connectionId) || connections[0]

	return {
		props: {
			model,
			connection,
			color,
			sectionQnty,
		},
	}
}

export async function getStaticPaths() {
	const models: ModelOrigin[] = await getModelsData()
	const paths = models
		.map(model => {
			if (!model.inStockSections) return []
			return model.inStockSections.split(',').map(sections => {
				return { params: { id: model.id, sections: sections.trim() } }
			})
		})
		.flat()

	return {
		paths: paths,
		fallback: false, // See the "fallback" section below
	}
}
