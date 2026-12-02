import { Box, Typography } from '@mui/material'
import { NextPage } from 'next'
import Image from "next/legacy/image"
import Link from 'next/link'
import React from 'react'

import Hero from '../../../components/hero/hero'
import PageHeader from '../../../components/pageHeader/pageHeader'
import PageTitle from '../../../components/pageTitle/pageTitle'

import * as styles from '../../../styles/styles'
import global from '../../../variables/global'
import { getArticleStaticProps } from '../../../utils/articleStrip'

type ArticlePageProps = {}

const ArticlePage: NextPage<ArticlePageProps> = () => {
	return (
        <Box>
            <PageHeader
				title={'Подбор радиаторов Arbonia на основе уже установленных радиаторов'}
				description={
					'При покупке радиаторов Arbonia необходимо определиться с требуемой мощностью. Только после этого можно переходить к выбору конкретной модели и его местоположению в помещении. В этой статье мы рассмотрим наиболее простой и эффективный вариант подбора радиаторов по мощности.'
				}
			/>
            <PageTitle
				breadcrumbs={[
					{ title: 'Главная', link: '/' },
					{ title: 'Полезная информация', link: '/articles' },
					{
						title: 'Подбор радиаторов Arbonia на основе уже установленных радиаторов',
						link: '/articles/calc-radiators-by-old-ones',
					},
				]}
			/>
            <Hero
				imgPath={'/images/sliders/slide-5.jpeg'}
				header={'Подбор радиаторов Arbonia на основе уже установленных радиаторов'}
			/>
            <Box sx={{ ...global.pagePadding, maxWidth: '900px', margin: 'auto' }}>
				<Typography
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					Правильно определить требуемую тепловую мощность радиаторов очень важно. Ведь недостаточная мощность приведет
					к тому, что в доме или квартире будет просто некомфортно жить в холодное время года. С другой стороны,
					радиатор с избыточной мощностью - это не только лишние расходы, но также и возможные корректировки в
					дизайн-проект квартиры, так как более мощный радиатор требует и больше места. .
				</Typography>

				<Typography
					variant='h5'
					component={'h2'}
					sx={{
                        marginTop: '40px'
                    }}
				>
					Проверка мощности установленных радиаторов
				</Typography>
				<Typography
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					Нашим клиентам, при покупке &#160;
					<a
						style={{ textDecoration: 'none' }}
						href='/'
					>
						<Typography
							sx={{ ...styles.standardTextRedLink }}
							component='span'
						>
							радиаторов Arbonia
						</Typography>
					</a>
					, мы всегда рекомендуем в первую очередь обращать внимание на то, какие радиаторы уже установлены и, если есть
					возможность, проверять, хватает ли их мощности в зимнее время. Этот подход более надежен, чем подбор
					радиаторов по некоторым формулам из интернета, которые могут дать лишь примерное представление о том, какая
					мощность требуется. Для типовой замены под окном отдельно собраны&#160;
					<a
						style={{ textDecoration: 'none' }}
						href='/catalog/standard'
					>
						<Typography
							sx={{ ...styles.standardTextRedLink }}
							component='span'
						>
							модели на замену старых батарей
						</Typography>
					</a>
					&#160;с межосевым 500 мм и складскими вариантами подключения.
				</Typography>
				<Typography component='div'
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					Расчет мощности радиаторов, основанный на таких параметарх как площадь помещения, высота потолков, площадь и
					тип остекления и т.д. не учитывает два ключевых фактора:
					<ul>
						<li>реальный уровень теплоизоляции дома</li>
						<li>температуру воды в трубах отопления</li>
					</ul>
				</Typography>
				<Typography
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					Последний является более важным, так как современные дома все имеют уже достаточно хороший уровень
					теплоизоляции, а вот разброс температуры подачи отопления разница очень сильно не только между домами разных
					конструкций и серий, но даже между домами одной серии и даже между подъездами внутри одного дома.
				</Typography>
				<Box sx={{
                    textAlign: 'center'
                }}>
					<img
						src='/images/articles/2022122701.jpg'
						alt='Горзонтальный 3-трубчатый радиаторы Arbonia'
						width={800}
						height={800}
					/>
				</Box>
				<Typography
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					Исходя из этого, простая проверка мощности уже установленных радиаторов - это отличный способ выяснить, какой
					радиатор вам требуется на каждое помещение.
				</Typography>

				<Typography
					variant='h5'
					component={'h2'}
					sx={{
                        marginTop: '40px'
                    }}
				>
					Если это новостройка
				</Typography>
				<Typography
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					В новых домах ситуация и проще и сложнее одновременно. С одной стороны, есть точная документация от
					застройщика или управляющей компании, где указаны требования к отопительным приборам. Управляющая компания
					ориентируется на заложенные в проект радиаторы при подаче тепла. Здесь невозможны ситуации, когда старый
					владелец квартиры поставил 10 лет назад алюминиевый радиатор с большим запасом и потому новый придется
					подбирать либо с такой же избыточной мощностью, либо пытаться “на глаз” определить, насколько его можно
					сделать слабее.
				</Typography>
				<Typography
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					С другой, в новой квартире без ремонта не всегда можно адекватно определить, насколько там тепло или насколько
					будет тепло после окончания ремонта. Также здесь дополнительной сложности добавляют правки в планировку,
					особенно если речь идет о присоединении утепленного балкона или лоджии. В таких случаях лучше перестраховаться
					и взять радиаторы мощнее установленных застройщиком.
				</Typography>

				<Typography
					variant='h5'
					component={'h2'}
					sx={{
                        marginTop: '40px'
                    }}
				>
					Что еще необходимо учесть
				</Typography>
				<Typography
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					Мощность - это не единственная характеристика радиатора, хотя и наиболее важная из всех. Имея понимание того,
					какая вам требуется мощность радиаторы, вы уже можете подобрать модель радиатора и более точно определяться с
					его размещением в помещении.
				</Typography>
				<Typography
                    sx={{
                        marginY: '20px',
                        ...styles.standardText
                    }}>
					Благодаря тому, что трубчатые радиаторы Arbonia могут быть как 2-трубчатыми, так и 6-трубчатыми, у вас
					появляется возможность варьировать их мощность меняя толщину моделей, а не только их высоту и ширину, которые
					могут быть ограничены.
				</Typography>
				<Box sx={{
                    textAlign: 'center'
                }}>
					<img
						src='/images/articles/2022122702.jpg'
						alt='Вертикальный 3-трубчатый радиаторы Arbonia'
						width={800}
						height={800}
					/>
				</Box>
			</Box>
        </Box>
    );
}

export default ArticlePage

export const getStaticProps = getArticleStaticProps('calc-radiators-by-old-ones')
