import { Box, Typography } from '@mui/material'
import type { GetStaticProps, NextPage } from 'next'

import getColorsData from '../api_utils/getColorsData'
import getConnectionsData from '../api_utils/getConnectionsData'
import getModelsData from '../api_utils/getModelsData'
import PageHeader from '../components/pageHeader/pageHeader'
import PodborCalculator from '../components/pagePodbor/podborCalculator'
import PageTitle from '../components/pageTitle/pageTitle'
import { PodborData } from '../utils/podbor'
import * as styles from '../styles/styles'
import global from '../variables/global'

type PodborProps = { data: PodborData }

const PAGE_TITLE = 'Подбор радиаторов Arbonia (Арбония) по площади комнаты — секции и цена'
const PAGE_DESCRIPTION =
	'Укажите площадь, высоту потолка и тип комнаты — покажем складские радиаторы Arbonia с нужной мощностью, числом секций и ценой. Можно сразу положить в корзину.'

const PodborPage: NextPage<PodborProps> = ({ data }) => {
	return (
		<Box>
			<PageHeader
				title={PAGE_TITLE}
				description={PAGE_DESCRIPTION}
			/>
			<PageTitle
				breadcrumbs={[
					{ title: 'Главная', link: '/' },
					{ title: 'Подбор по площади', link: '/podbor' },
				]}
			/>
			<Box sx={{ ...global.pagePadding, maxWidth: '1000px', margin: 'auto' }}>
				<Typography
					variant='h4'
					component='h1'
					sx={{ marginTop: '20px' }}
				>
					Подбор радиаторов Arbonia по площади
				</Typography>
				<Typography
					component='div'
					sx={{ marginTop: '10px', marginBottom: '20px', ...styles.standardText }}
				>
					Укажите площадь, высоту потолка и тип комнаты. Ниже будут складские радиаторы, которым хватает мощности: с числом секций,
					длиной и ценой.
				</Typography>

				<PodborCalculator data={data} />

				<Box sx={{ marginTop: '48px' }}>
					<Typography
						component='h2'
						variant='h5'
					>
						Как считается мощность
					</Typography>
					<Typography
						component='div'
						sx={{ marginTop: '12px', ...styles.standardText }}
					>
						<p style={{ margin: '0 0 8px' }}>
							Площадь умножается на 100 Вт на м², затем на поправку по высоте потолка (высота / 2,7 м, не меньше 0,8) и на
							поправку по типу комнаты: обычная 1,0; угловая или старые окна 1,1; хорошо утеплённая 0,9.
						</p>
						<p style={{ margin: '0 0 8px' }}>
							Число секций — наименьшее из складских, при котором мощность радиатора при выбранном ΔT не ниже нужной. Мощность
							секции берётся из каталога Arbonia: при ΔT 50 и ΔT 60 она разная, при более низкой температуре теплоносителя секций
							нужно больше.
						</p>
						<p style={{ margin: 0 }}>
							Это предварительная оценка, а не теплотехнический расчёт. Если известна проектная нагрузка на комнату, ориентируйтесь на неё.
							Подробнее: <a href='/articles/arbonia-2180-po-ploshadi'>калькулятор Arbonia 2180</a>,{' '}
							<a href='/articles/delta-t-teplootdacha'>что такое ΔT</a>. Нужна помощь с расчётом —{' '}
							<a href='/request'>отправьте запрос</a>.
						</p>
					</Typography>
				</Box>
			</Box>
		</Box>
	)
}

export default PodborPage

export const getStaticProps: GetStaticProps<PodborProps> = async () => {
	const [models, colors, connections] = await Promise.all([getModelsData(), getColorsData(), getConnectionsData()])
	const stockModels = models.filter(model => model.inStock === 'true')
	const colorIds = new Set(stockModels.map(model => model.color))
	const connectionIds = new Set(stockModels.map(model => model.connection))

	// JSON-круг убирает undefined, который getStaticProps не принимает
	const data: PodborData = JSON.parse(
		JSON.stringify({
			models: stockModels.map(model => ({ ...model, description: '' })),
			colors: colors.filter(color => colorIds.has(color.id)),
			connections: connections.filter(connection => connectionIds.has(connection.id)),
		}),
	)

	return { props: { data } }
}
