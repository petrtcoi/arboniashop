import { Box, Button, Typography } from '@mui/material'
import { GetStaticProps, NextPage } from 'next'
import Head from 'next/head'
import Script from 'next/script'
import React from 'react'

import Hero from '../../../components/hero/hero'
import PageHeader from '../../../components/pageHeader/pageHeader'
import PageTitle from '../../../components/pageTitle/pageTitle'
import * as styles from '../../../styles/styles'
import global from '../../../variables/global'
import { ArticleStripCompactSlot } from '../../../components/articles/ArticleProductStrip'
import getConnectionsData from '../../../api_utils/getConnectionsData'
import getModelsData from '../../../api_utils/getModelsData'
import { buildArticleStrip } from '../../../utils/articleStrip'

const faqItems = [
	{
		question: 'Что означает нижнее подключение Arbonia №69 ТВВ?',
		answer:
			'Это вариант с двумя нижними выводами, расположенными на расстоянии 50 мм между осями, и встроенным термовентилем. Снаружи устанавливают нижний узел подключения и, при необходимости, совместимую термостатическую головку.',
	},
	{
		question: 'Где у №69 ТВВ подача, а где обратка?',
		answer:
			'Расположение зависит от исполнения и стороны встроенного клапана, поэтому его нельзя определять по фотографии похожей модели. Подачу и обратку сверяют с монтажной схемой конкретной позиции до вывода труб.',
	},
	{
		question: 'Входит ли термоголовка и нижний узел в комплект?',
		answer:
			'Не всегда. Встроенный клапан, нижний узел, термоголовка, переходники и кронштейны — разные элементы комплектации. Перед заказом нужно получить список того, что входит именно в выбранную позицию.',
	},
	{
		question: 'Можно ли заменить боковое подключение на нижнее без переноса труб?',
		answer:
			'Обычно нет: для №69 ТВВ трубы должны прийти к нижним выводам с шагом 50 мм и в правильной последовательности. Если существующие трубы подходят сбоку, версия №12 чаще позволяет выполнить замену с меньшим объёмом работ.',
	},
	{
		question: 'Подходит ли нижнее подключение для однотрубной системы?',
		answer:
			'Возможность зависит от схемы стояка, наличия байпаса и гидравлического расчёта. Нельзя допускать, чтобы регулирование одного радиатора останавливало циркуляцию у соседей. Решение должен подтвердить инженер или управляющая организация.',
	},
]

const articleJsonLd = {
	'@context': 'https://schema.org',
	'@type': 'Article',
	headline: 'Подключение радиаторов Arbonia (Арбония): коды №12, №69 ТВВ, боковое и нижнее',
	description: 'Коды подключения радиаторов Arbonia: боковое №12, нижнее №69 ТВВ, №98, №99. Что означает код, что есть в наличии, как не перепутать подачу и обратку.',
	mainEntityOfPage: 'https://arboniashop.ru/articles/connections',
	author: { '@type': 'Organization', name: 'ArboniaShop' },
	publisher: { '@type': 'Organization', name: 'ArboniaShop' },
}

const faqJsonLd = {
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: faqItems.map(item => ({
		'@type': 'Question',
		name: item.question,
		acceptedAnswer: { '@type': 'Answer', text: item.answer },
	})),
}

const cellStyle: React.CSSProperties = { border: '1px solid #dddddd', padding: '10px 12px', verticalAlign: 'top' }

type ConnectionRow = {
	id: string
	code: string
	description: string
	/** «боковое» или «нижнее». */
	kind: string
	/** Серии, в которых есть складские позиции с этим подключением; пусто — только под заказ. */
	stockSeries: string[]
}

type ArticlePageProps = { connectionRows: ConnectionRow[] }

const ArticlePage: NextPage<ArticlePageProps> = ({ connectionRows }) => {
	return (
        <Box>
            <Head><link key='canonical' rel='canonical' href='https://arboniashop.ru/articles/connections' /></Head>
            <Script id='connections-article-jsonld' type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
            <Script id='connections-faq-jsonld' type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
            <PageHeader
				title='Подключение радиаторов Arbonia (Арбония): коды №12, №69 ТВВ, боковое и нижнее'
				description='Коды подключения радиаторов Arbonia: боковое №12, нижнее №69 ТВВ, №98, №99. Что означает код, что есть в наличии, как не перепутать подачу и обратку.'
			/>
            <PageTitle
				breadcrumbs={[
					{ title: 'Главная', link: '/' },
					{ title: 'Полезная информация', link: '/articles' },
					{ title: 'Подключение радиаторов Arbonia', link: '/articles/connections' },
				]}
			/>
            <Hero
				imgPath='/images/articles/100.jpg'
				header='Подключение радиаторов Arbonia: коды и схемы'
				subheader='Как подготовить выводы, выбрать узел и не перепутать подачу с обраткой'
			/>
            <Box sx={{ ...global.pagePadding, maxWidth: '920px', margin: 'auto' }}>
				<Typography
                    sx={{
                        marginTop: '28px',
                        ...styles.standardText
                    }}>
					Нижнее подключение удобно тем, что трубы подходят к радиатору снизу и не занимают боковые части прибора.
					Такую схему часто закладывают в новом доме или во время капитального ремонта, когда разводку можно спрятать
					в полу или стене. У Arbonia популярное исполнение обозначается №69 ТВВ: нижние выводы находятся на
					расстоянии 50 мм друг от друга, а внутри радиатора установлен термостатический клапан. Но компактный внешний
					вид не означает, что монтаж можно спланировать по одной фотографии. До стяжки нужны точная модель,
					монтажный чертёж, сторона подачи и список арматуры.
				</Typography>
				<Typography
                    sx={{
                        marginTop: '18px',
                        ...styles.standardText
                    }}>
					В этом руководстве разберём всю цепочку: чем №69 ТВВ отличается от бокового №12, как работает встроенный
					клапан, зачем нужна термоголовка, что входит в нижний узел и какие данные передать монтажнику. Если модель уже
					выбрана, можно сразу перейти к <a href='/catalog/standard'>складским радиаторам Arbonia под окно</a> и
					проверить доступные варианты подключения. Для окончательной комплектации всё равно сверяйте документацию конкретной
					позиции: расположение элементов и состав поставки могут различаться.
				</Typography>

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Что означает маркировка №69 ТВВ</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						№69 ТВВ — это вариант присоединения, а не отдельная модель радиатора. Например, Arbonia 3050 может быть
						выполнена с боковыми отверстиями №12 или с нижними выводами №69 ТВВ. У нижней версии теплоноситель поступает
						через один из патрубков, проходит через клапан и каналы прибора, а затем возвращается в систему через второй
						патрубок. Между осями выводов — 50 мм, что позволяет использовать компактный Н-образный узел подключения.
					</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						Встроенный клапан находится в верхней части одного из коллекторов и управляет расходом теплоносителя. На
						него устанавливается термостатическая головка. Она измеряет температуру воздуха вокруг себя и механически
						прикрывает или открывает клапан. Таким образом, встроенный клапан, декоративная термоголовка и нижний узел —
						три разных элемента. Формулировка «со встроенным термовентилем» не гарантирует, что в коробке уже лежит
						полный комплект для присоединения к трубам.
					</Typography>
				</Box>

				<ArticleStripCompactSlot />

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Боковое №12 или нижнее №69 ТВВ: практическое сравнение</Typography>
					<Box sx={{ overflowX: 'auto', marginTop: '18px' }}>
						<table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
							<thead><tr><th style={{ ...cellStyle, background: '#f6f6f6' }}>Критерий</th><th style={{ ...cellStyle, background: '#f6f6f6' }}>Боковое №12</th><th style={{ ...cellStyle, background: '#f6f6f6' }}>Нижнее №69 ТВВ</th></tr></thead>
							<tbody>
								<tr><td style={cellStyle}>Подводка труб</td><td style={cellStyle}>К боковым отверстиям радиатора</td><td style={cellStyle}>К двум нижним выводам с шагом 50 мм</td></tr>
								<tr><td style={cellStyle}>Типичный сценарий</td><td style={cellStyle}>Замена существующей батареи, открытая разводка</td><td style={cellStyle}>Новый ремонт, скрытая разводка из пола или стены</td></tr>
								<tr><td style={cellStyle}>Регулирование</td><td style={cellStyle}>Клапан и арматура подбираются под схему отдельно</td><td style={cellStyle}>В прибор встроен термовентиль; нужна совместимая головка</td></tr>
								<tr><td style={cellStyle}>Подготовка до отделки</td><td style={cellStyle}>Важно межосевое расстояние боковых труб</td><td style={cellStyle}>Нужны точные оси, сторона подачи и высота узла</td></tr>
								<tr><td style={cellStyle}>Когда проще</td><td style={cellStyle}>Когда трубы уже находятся сбоку</td><td style={cellStyle}>Когда трассу проектируют с нуля</td></tr>
							</tbody>
						</table>
					</Box>
					<Typography
                        sx={{
                            marginTop: '16px',
                            ...styles.standardText
                        }}>
						Нижнее подключение не является автоматически «лучшим»: оно эстетично при подготовленной разводке, но
						требует более точной разметки. При замене старой батареи боковой вариант часто экономит время и снижает риск
						повреждения отделки. Выбирать нужно не по внешнему виду одного элемента, а по всей схеме — от стояка или
						коллектора до способа регулирования прибора.
					</Typography>
				</Box>

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Коды подключения Arbonia</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						Подключение у Arbonia обозначается номером: №12 — боковое, остальные коды в таблице — нижнее. Ниже все коды из
						нашего каталога и то, какие из них есть в складской программе. Остальные исполнения делают под заказ.
					</Typography>
					<Box sx={{ overflowX: 'auto', marginTop: '18px' }}>
						<table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
							<thead><tr><th style={{ ...cellStyle, background: '#f6f6f6' }}>Код</th><th style={{ ...cellStyle, background: '#f6f6f6' }}>Что это</th><th style={{ ...cellStyle, background: '#f6f6f6' }}>Подключение</th><th style={{ ...cellStyle, background: '#f6f6f6' }}>Складская программа</th></tr></thead>
							<tbody>
								{connectionRows.map(row => (
									<tr key={row.id}>
										<td style={cellStyle}>{row.code}</td>
										<td style={cellStyle}>{row.description}</td>
										<td style={cellStyle}>{row.kind}</td>
										<td style={cellStyle}>{row.stockSeries.length > 0 ? `В наличии: ${row.stockSeries.join(', ')}` : 'Под заказ'}</td>
									</tr>
								))}
							</tbody>
						</table>
					</Box>
					<Typography
                        sx={{
                            marginTop: '16px',
                            ...styles.standardText
                        }}>
						ТВВ означает встроенный термовентиль вверху, ТВН — внизу. Пример: Arbonia 2180 на 8 секций
						с нижним подключением <a href='/models/2180-9016-69tvv/8'>№69 ТВВ</a> и с боковым <a href='/models/2180-9016-12/8'>№12</a>.
					</Typography>
				</Box>

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Подача и обратка: почему их нельзя менять местами</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						Термостатический клапан рассчитан на определённое направление потока. Если подать воду с обратной стороны,
						клапан может работать нестабильно: появляется шум, вибрация, хуже поддерживается температура. Сам радиатор
						при этом иногда остаётся тёплым, поэтому ошибку замечают не сразу. Ориентироваться только на правило «подача
						слева» или «подача справа» нельзя. Исполнение радиатора, расположение клапана и схема производителя имеют
						приоритет.
					</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						Правильный порядок такой: сначала выбирают точный артикул и число секций, затем получают монтажный чертёж,
						после чего монтажник отмечает подающий и обратный трубопровод. Если трубы уже выведены, до заказа проверяют,
						можно ли выбрать нужное исполнение или безопасно изменить разводку. Перекрёстное подключение и случайные
						переходники не должны становиться способом исправить ошибку после чистовой отделки.
					</Typography>
				</Box>

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Из чего состоит комплект нижнего подключения</Typography>
					<Typography
                        component='div'
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						<ul>
							<li><strong>Радиатор в исполнении №69 ТВВ.</strong> Внутри него находится клапанная вставка, а снизу — два патрубка.</li>
							<li><strong>Нижний узел.</strong> Соединяет патрубки с трубами и позволяет изолировать прибор для обслуживания. Бывает прямым или угловым.</li>
							<li><strong>Переходники.</strong> Подбираются под материал и диаметр трубы; резьбовые размеры сверяют по документации.</li>
							<li><strong>Термостатическая головка.</strong> Управляет встроенным клапаном; должна быть совместима по типу присоединения.</li>
							<li><strong>Кронштейны и воздухоотводчик.</strong> Состав поставки проверяют отдельно, особенно для вертикальных моделей.</li>
						</ul>
					</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						Прямой нижний узел чаще используют, когда трубы выходят вертикально из пола. Угловой — когда они подходят из
						стены. Это общий принцип, но конкретная геометрия зависит от отделки и положения радиатора. Узел не должен
						испытывать усилие от криво выведенных труб; соединения должны оставаться доступными для проверки и сервиса.
					</Typography>
				</Box>

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Как выбрать термоголовку</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						Сначала проверяют совместимость с клапанной вставкой, затем форму и условия измерения температуры. Обычная
						головка работает корректно, когда вокруг неё свободно циркулирует комнатный воздух. Если радиатор закрыт
						плотной шторой, экраном или мебелью, датчик оказывается в локальной тёплой зоне и преждевременно уменьшает
						подачу. В таких случаях рассматривают головку с выносным датчиком или меняют расположение текстиля и мебели.
					</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						Термоголовка не увеличивает максимальную мощность радиатора. Она лишь ограничивает расход, когда в комнате
						достигнута заданная температура. Если прибор изначально выбран слишком маленьким или температура
						теплоносителя ниже расчётной, установка регулятора не компенсирует недостаток тепла.
					</Typography>
				</Box>

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Монтаж: последовательность работ</Typography>
					<Typography
                        component='div'
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						<ol>
							<li><strong>Тепловой расчёт.</strong> Определите серию и число секций с учётом температурного графика системы.</li>
							<li><strong>Проверка места.</strong> Измерьте стену, чистовой пол, подоконник, плинтус и зазоры для конвекции.</li>
							<li><strong>Монтажная схема.</strong> Зафиксируйте оси патрубков, сторону клапана, подачу и обратку.</li>
							<li><strong>Вывод труб.</strong> Подготовьте их до стяжки, но окончательную подрезку выполняйте по месту.</li>
							<li><strong>Крепление радиатора.</strong> Используйте подходящие кронштейны и основание, рассчитанное на массу заполненного прибора.</li>
							<li><strong>Подключение и опрессовка.</strong> Проверьте герметичность при испытательном давлении, предусмотренном проектом.</li>
							<li><strong>Пуск.</strong> Удалите воздух, проверьте прогрев секций, отсутствие шума и работу клапана.</li>
						</ol>
					</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						В многоквартирном доме работы выполняют с учётом правил управляющей организации. Особенно внимательно
						относятся к однотрубным стоякам: байпас и запорная арматура не должны позволять пользователю случайно
						перекрыть общий поток. Рабочее и испытательное давление, качество теплоносителя и допустимость конкретного
						прибора проверяют по проекту дома, а не по универсальному совету из интернета.
					</Typography>
				</Box>

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Семь частых ошибок</Typography>
					<Typography
                        component='div'
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						<ol>
							<li>Вывести трубы до выбора модели и числа секций.</li>
							<li>Считать, что шаг 50 мм автоматически гарантирует совместимость.</li>
							<li>Перепутать подачу и обратку у встроенного клапана.</li>
							<li>Не оставить места для нижнего узла, плинтуса и чистового пола.</li>
							<li>Заказать только радиатор, забыв узел, переходники и термоголовку.</li>
							<li>Закрыть термоголовку шторой или мебелью.</li>
							<li>Подбирать число секций по площади без учёта температуры теплоносителя и остекления.</li>
						</ol>
					</Typography>
				</Box>

				<Box sx={{
                    marginTop: '38px'
                }}>
					<Typography component='h2' variant='h5'>Какие модели Arbonia бывают с №69 ТВВ</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						В складской программе есть низкие 3030 и 3037, стандартные 2050, 2057, 3050 и 3057, а также вертикальные
						2180 и 3180. Двухтрубчатые модели тоньше; трёхтрубчатые глубже, но дают больше тепла на сопоставимой длине.
						Высоту выбирают по месту установки, глубину — по доступному пространству, число секций — по расчётной
						мощности. Белый RAL 9016 чаще доступен быстрее, а другие цвета и исполнения требуют проверки срока.
					</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						Для примера, вертикальный Arbonia 2180 на 8 секций: <a href='/models/2180-9016-69tvv/8'>с нижним подключением №69 ТВВ</a> и <a href='/models/2180-9016-12/8'>с боковым №12</a>.
					</Typography>
					<Box
                        sx={{
                            marginTop: '22px',
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '12px'
                        }}>
						<a href='/catalog/standard' style={{ textDecoration: 'none' }}><Button variant='contained' color='secondary'>Смотреть модели под окно</Button></a>
						<a href='/request' style={{ textDecoration: 'none' }}><Button variant='outlined' color='secondary'>Проверить расчёт и комплект</Button></a>
					</Box>
				</Box>

				<Box sx={{
                    marginTop: '44px'
                }}>
					<Typography component='h2' variant='h5'>Частые вопросы</Typography>
					{faqItems.map(item => <Box key={item.question} sx={{
                        marginTop: '22px'
                    }}><Typography component='h3' variant='h6'>{item.question}</Typography><Typography
                        sx={{
                            marginTop: '8px',
                            ...styles.standardText
                        }}>{item.answer}</Typography></Box>)}
				</Box>
				<Box
                    sx={{
                        marginTop: '44px',
                        marginBottom: '30px'
                    }}>
					<Typography component='h2' variant='h5'>Итог</Typography>
					<Typography
                        sx={{
                            marginTop: '14px',
                            ...styles.standardText
                        }}>
						№69 ТВВ — аккуратное решение для проекта, где разводку можно подготовить заранее. Надёжный результат дают
						не сами «50 мм», а согласованная цепочка: тепловой расчёт, точный артикул, монтажный чертёж, правильная
						подача, совместимый узел и проверенная комплектация. Если трубы уже выведены сбоку, сравните стоимость
						переделки с моделью №12 — иногда более простая схема оказывается рациональнее.
					</Typography>
				</Box>
			</Box>
        </Box>
    );
}

export default ArticlePage

export const getStaticProps: GetStaticProps<ArticlePageProps> = async () => {
	const [models, connections, articleStrip] = await Promise.all([getModelsData(), getConnectionsData(), buildArticleStrip('connections')])
	const connectionRows: ConnectionRow[] = connections.map(connection => {
		const series = models
			.filter(model => model.inStock === 'true' && model.connection === connection.id)
			.map(model => model.id.split('-')[0])
		return {
			id: connection.id,
			code: connection.nameShort,
			description: connection.description,
			kind: connection.id.startsWith('12') ? 'боковое' : 'нижнее',
			stockSeries: Array.from(new Set(series)).sort(),
		}
	})
	return { props: { connectionRows, articleStrip } }
}
