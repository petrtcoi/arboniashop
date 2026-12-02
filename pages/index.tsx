import { Box, Typography } from '@mui/material'
import type { NextPage } from 'next'

import getColorsData from '../api_utils/getColorsData'
import getConnectionsData from '../api_utils/getConnectionsData'
import getModelsData from '../api_utils/getModelsData'
import BlockHowReadModel from '../components/blockHowReadModel/blockHowReadModel'
import PageHeader from '../components/pageHeader/pageHeader'
import AboutArbonia from '../components/pageMain/aboutArbonia'
import AboutManufacturer from '../components/pageMain/aboutManufacturer'
import Advantages from '../components/pageMain/advantages'
import { AllModels } from '../components/pageMain/allModels'
import Bestsellers from '../components/pageMain/bestsellers'
import { InStockModels } from '../components/pageMain/inStockModels'
import Portfolio from '../components/pageMain/portfolio'
import WhyMouseLite from '../components/pageMain/whyMouseLite'
import PageTitle from '../components/pageTitle/pageTitle'
import { ColorOrigin } from '../models/colorOrigin.model'
import { ConnectionOrigin } from '../models/connectionOrigin.model'
import { ModelOrigin } from '../models/modelOrigin.model'

import global from '../variables/global'

type Props = {
	models: ModelOrigin[]
	colors: ColorOrigin[]
	connections: ConnectionOrigin[]
}

const Home: NextPage<Props> = (props: Props) => {
	return (
        <Box>
            <PageHeader
				title={'Радиаторы Arbonia (Арбония) в наличии в Москве и СПб — цены за готовый радиатор'}
				description={
					'Радиаторы Arbonia (Арбония) в наличии и под заказ: актуальные цены, модели под окно, вертикальные и низкие радиаторы, боковое и нижнее подключение. Склады в Москве и Санкт-Петербурге, доставка по России, официальная гарантия 10 лет.'
				}
			/>
            <PageTitle
				header={'Купить радиаторы Arbonia с гарантией 10 лет'}
				subheader={'Доставка со складов в Москве и Санкт-Петербурге в любой город России'}
			/>

            {/* <Hero
				imgPath={'/images/sliders/high.jpeg'}
				header={'Трубчатые радиаторы Arbonia'}
				subheader={'Полный ассортимент стальных трубчатых радиаторов. В наличии и под заказ.'}
			/> */}
            <Box sx={{ ...global.pagePadding, maxWidth: '1200px', margin: 'auto' }}>
				<Typography
					variant='h4'
					component={'h1'}
					align='center'
					sx={{ marginTop: '50px' }}
				>
					Купить трубчатые радиаторы <span style={{ color: '#EF7D00', fontWeight: 600 }}>Arbonia</span>
				</Typography>
				<Typography style={{ fontSize: '0.8rem', textAlign: 'center', opacity: 0.9 }}>
					Полный ассортимент стальных трубчатых радиаторов. В наличии и под заказ
				</Typography>
			</Box>

            <Box sx={{ ...global.pagePadding, maxWidth: '1200px', margin: 'auto' }}>
				<Box
                    sx={{
                        marginTop: '50px',
                        paddingX: { xs: '10px', md: '20px' }
                    }}>
					<Bestsellers {...props} />
				</Box>

				<Box
                    sx={{
                        marginTop: '50px',
                        paddingX: { xs: '10px', md: '40px' }
                    }}>
					<InStockModels />
					<Box sx={{
                        marginTop: '30px'
                    }}>
						<BlockHowReadModel />
					</Box>
				</Box>

				<Box
                    sx={{
                        marginTop: '50px',
                        paddingX: { xs: '10px', md: '20px' }
                    }}>
					<AboutArbonia />
				</Box>

				<Box
                    sx={{
                        marginTop: '40px',
                        paddingY: '40px',
                        backgroundColor: '#e6e6e6'
                    }}>
					<Box sx={{
                        paddingX: { xs: '10px', md: '20px' }
                    }}>
						<WhyMouseLite />
					</Box>
				</Box>

				<Box
                    sx={{
                        marginTop: '50px',
                        paddingX: { xs: '20px', md: '30px' }
                    }}>
					<Advantages />
				</Box>

				<Box
                    sx={{
                        marginTop: '40px',
                        paddingY: '40px'
                    }}>
					<Box sx={{
                        paddingX: { xs: '20px', md: '20px' }
                    }}>
						<AboutManufacturer />
					</Box>
				</Box>

				<Box
                    id='all-models'
                    sx={{
                        marginTop: '-100px',
                        paddingTop: '50px',
                        paddingX: { xs: '10px', md: '20px' }
                    }}>
					<AllModels models={props.models} />
				</Box>

				<Box
                    sx={{
                        marginTop: '40px',
                        paddingX: { xs: '10px', md: '20px' }
                    }}>
					<Portfolio />
				</Box>
			</Box>
        </Box>
    );
}

export async function getStaticProps() {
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

export default Home
