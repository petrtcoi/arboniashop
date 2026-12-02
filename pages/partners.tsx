import { Box, Button, Typography } from '@mui/material'
import type { NextPage } from 'next'

import PageHeader from '../components/pageHeader/pageHeader'
import PageTitle from '../components/pageTitle/pageTitle'

import { reachGoal } from '../utils/metrika'

import * as styles from '../styles/styles'
import global from '../variables/global'

const WHATSAPP_TEXT = 'Здравствуйте! Я дизайнер / прораб, хочу обсудить сотрудничество по радиаторам Arbonia.'
const phone495Text = `+7 ${String(global.phone495String).replace(/\s+/g, ' ')}`

const steps = [
	'Пришлите план, спецификацию или список комнат с размерами окон. В тот же рабочий день вернём подбор: модели Arbonia, число секций, мощность, подключение и цену.',
	'Подготовим спецификацию и счёт — на вас или на заказчика, как удобнее.',
	'Отгрузим со склада в Москве или Санкт-Петербурге на объект, в другие города — транспортной компанией.',
]

const buttonSx = {
	borderRadius: '10px',
	padding: '10px 20px',
	textTransform: 'none' as const,
	color: '#333333',
	borderColor: '#bdbdbd',
	'&:hover': { borderColor: '#ef7d00', backgroundColor: 'transparent' },
}

const onContactClick = () => reachGoal('partners_contact_click')

const PagePartners: NextPage = () => {
	return (
		<Box>
			<PageHeader
				title='Дизайнерам, архитекторам и прорабам — ArboniaShop'
				description='Подбор радиаторов Arbonia по проекту в тот же день, спецификация и счёт, отгрузка на объект в Москве, Санкт-Петербурге и по России.'
			/>
			<PageTitle
				header={'Специализированный магазин Arbonia в России'}
				subheader={'Доставка со складов в Москве и Санкт-Петербурге'}
				breadcrumbs={[
					{ title: 'Главная', link: '/' },
					{ title: 'Дизайнерам и прорабам', link: '/partners' },
				]}
			/>
			<Box sx={{ ...global.pagePadding, maxWidth: '800px', margin: 'auto' }}>
				<Typography
					variant='h4'
					component='h1'
					gutterBottom
					sx={{ marginTop: '40px' }}
				>
					Дизайнерам, архитекторам и прорабам
				</Typography>
				<Typography sx={{ ...styles.standardText, marginTop: '16px' }}>
					Работаем с дизайнерами интерьера, архитекторами, прорабами и монтажными бригадами.
				</Typography>

				<Box sx={{ marginTop: '36px' }}>
					<Typography
						variant='h5'
						component='h2'
						sx={{ marginBottom: '10px' }}
					>
						Как это устроено
					</Typography>
					<Box
						component='ol'
						sx={{ margin: 0, paddingLeft: '22px' }}
					>
						{steps.map(step => (
							<Box
								component='li'
								key={step}
								sx={{ ...styles.standardText, marginTop: '8px' }}
							>
								{step}
							</Box>
						))}
					</Box>
					<Typography sx={{ ...styles.standardText, marginTop: '16px' }}>
						Покраска в любой цвет RAL, чертежи и сертификаты — по запросу.
					</Typography>
				</Box>

				<Box sx={{ marginTop: '36px' }}>
					<Typography sx={styles.standardText}>Условия сотрудничества обсуждаем лично. Напишите или позвоните:</Typography>
					<Box
						sx={{
							marginTop: '16px',
							display: 'flex',
							flexDirection: 'row',
							flexWrap: 'wrap',
							gap: '12px',
						}}
					>
						<Button
							component='a'
							variant='outlined'
							href={`https://wa.me/${global.whatsApp}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
							onClick={onContactClick}
							sx={buttonSx}
						>
							WhatsApp
						</Button>
						<Button
							component='a'
							variant='outlined'
							href='https://t.me/RadiatorLuxBot'
							onClick={onContactClick}
							sx={buttonSx}
						>
							Telegram
						</Button>
						<Button
							component='a'
							variant='outlined'
							href={`tel:${global.phone495}`}
							onClick={onContactClick}
							sx={buttonSx}
						>
							{phone495Text}
						</Button>
						<Button
							component='a'
							variant='outlined'
							href={`mailto:${global.email}`}
							onClick={onContactClick}
							sx={buttonSx}
						>
							{global.email}
						</Button>
						<Button
							component='a'
							variant='contained'
							href='/request'
							onClick={onContactClick}
							sx={{
								...buttonSx,
								color: '#ffffff',
								backgroundColor: '#ef7d00',
								'&:hover': { backgroundColor: '#cf6d00' },
							}}
						>
							Отправить проект
						</Button>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}

export default PagePartners

export async function getStaticProps() {
	return {
		props: {},
	}
}
