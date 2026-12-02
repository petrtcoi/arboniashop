import { Box, Button, Typography } from '@mui/material'
import type { NextPage } from 'next'

import PageHeader from '../components/pageHeader/pageHeader'
import PageTitle from '../components/pageTitle/pageTitle'
import JsonLd from '../components/seo/JsonLd'

import * as styles from '../styles/styles'
import global from '../variables/global'

const phone495Text = `+7 ${String(global.phone495String).replace(/\s+/g, ' ')}`
const phone812Text = `+7 ${String(global.phone812String).replace(/\s+/g, ' ')}`
const whatsAppText = '+7 966 758-92-02'

const linkSx = {
	...styles.standardText,
	color: '#1976D2',
	textDecoration: 'none',
	'&:hover': { textDecoration: 'underline' },
}

const blockSx = { marginTop: '36px' }
const headingSx = { marginBottom: '10px' }

const contactsJsonLd = [
	{
		'@context': 'https://schema.org',
		'@type': 'ContactPage',
		name: 'Контакты ArboniaShop',
		url: 'https://arboniashop.ru/contacts',
	},
]

const PageContacts: NextPage = () => {
	return (
		<Box>
			<PageHeader
				title='Контакты магазина радиаторов Arbonia — ArboniaShop'
				description='Телефоны в Москве и Санкт-Петербурге, WhatsApp, Telegram и почта магазина радиаторов Arbonia. Пн–пт 10:00–19:00. Доставка по России.'
			/>
			<JsonLd
				id='contacts-json-ld'
				data={contactsJsonLd}
			/>
			<PageTitle
				header={'Специализированный магазин Arbonia в России'}
				subheader={'Доставка со складов в Москве и Санкт-Петербурге'}
				breadcrumbs={[
					{ title: 'Главная', link: '/' },
					{ title: 'Контакты', link: '/contacts' },
				]}
			/>
			<Box sx={{ ...global.pagePadding, maxWidth: '800px', margin: 'auto' }}>
				<Typography
					variant='h4'
					component='h1'
					gutterBottom
					sx={{ marginTop: '40px' }}
				>
					Контакты
				</Typography>

				<Box sx={blockSx}>
					<Typography
						variant='h5'
						component='h2'
						sx={headingSx}
					>
						Телефоны
					</Typography>
					<Typography
						component='div'
						sx={styles.standardText}
					>
						<Box>
							Москва:{' '}
							<Typography
								component='a'
								href={`tel:${global.phone495}`}
								sx={linkSx}
							>
								{phone495Text}
							</Typography>
						</Box>
						<Box sx={{ marginTop: '6px' }}>
							Санкт-Петербург:{' '}
							<Typography
								component='a'
								href={`tel:${global.phone812}`}
								sx={linkSx}
							>
								{phone812Text}
							</Typography>
						</Box>
					</Typography>
				</Box>

				<Box sx={blockSx}>
					<Typography
						variant='h5'
						component='h2'
						sx={headingSx}
					>
						Мессенджеры и почта
					</Typography>
					<Typography
						component='div'
						sx={styles.standardText}
					>
						<Box>
							WhatsApp:{' '}
							<Typography
								component='a'
								href={`https://wa.me/${global.whatsApp}`}
								sx={linkSx}
							>
								{whatsAppText}
							</Typography>
						</Box>
						<Box sx={{ marginTop: '6px' }}>
							Telegram:{' '}
							<Typography
								component='a'
								href='https://t.me/RadiatorLuxBot'
								sx={linkSx}
							>
								@RadiatorLuxBot
							</Typography>
						</Box>
						<Box sx={{ marginTop: '6px' }}>
							Почта:{' '}
							<Typography
								component='a'
								href={`mailto:${global.email}`}
								sx={linkSx}
							>
								{global.email}
							</Typography>
						</Box>
					</Typography>
				</Box>

				<Box sx={blockSx}>
					<Typography
						variant='h5'
						component='h2'
						sx={headingSx}
					>
						Часы работы
					</Typography>
					<Typography sx={styles.standardText}>
						Пн–пт 10:00–19:00 (МСК). Заявки с сайта принимаем круглосуточно, отвечаем в рабочее время.
					</Typography>
				</Box>

				<Box sx={blockSx}>
					<Typography
						variant='h5'
						component='h2'
						sx={headingSx}
					>
						Офис
					</Typography>
					<Typography sx={styles.standardText}>
						Центральный офис: 192019, Россия, г. Санкт-Петербург, пр-кт Обуховской обороны, д. 7, литера С, офис 6
					</Typography>
				</Box>

				<Box sx={blockSx}>
					<Typography
						variant='h5'
						component='h2'
						sx={headingSx}
					>
						Доставка
					</Typography>
					<Typography sx={styles.standardText}>
						Склады в Москве и Санкт-Петербурге. По Москве и Санкт-Петербургу доставляем до двери, в другие города —
						транспортной компанией. Подробнее — на странице{' '}
						<Typography
							component='a'
							href='/delivery'
							sx={linkSx}
						>
							«Доставка и оплата»
						</Typography>
						.
					</Typography>
				</Box>

				<Box sx={blockSx}>
					<Typography
						variant='h5'
						component='h2'
						sx={headingSx}
					>
						Реквизиты
					</Typography>
					<Typography
						component='div'
						sx={styles.standardText}
					>
						<Box sx={{ fontWeight: 600 }}>ООО «ХОУМ КОМФОРТ»</Box>
						<Box>ИНН/КПП: 7811788339 / 781101001</Box>
						<Box>ОГРН: 1237800065865</Box>
					</Typography>
				</Box>

				<Box sx={{ marginTop: '40px' }}>
					<Button
						component='a'
						href='/request'
						variant='contained'
						sx={{
							backgroundColor: '#ef7d00',
							borderRadius: '10px',
							padding: '10px 24px',
							'&:hover': { backgroundColor: '#cf6d00' },
						}}
					>
						Отправить запрос на подбор
					</Button>
				</Box>
			</Box>
		</Box>
	)
}

export default PageContacts

export async function getStaticProps() {
	return {
		props: {},
	}
}
