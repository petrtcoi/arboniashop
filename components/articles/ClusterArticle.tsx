import { Box } from '@mui/material'
import Head from 'next/head'
import React, { useContext } from 'react'
import { ArticleProductStripCompact, ArticleStripContext } from './ArticleProductStrip'
import PageHeader from '../pageHeader/pageHeader'
import PageTitle from '../pageTitle/pageTitle'
import JsonLd from '../seo/JsonLd'
import css from './ClusterArticle.module.css'

export type ClusterArticleData = {
	slug: string
	title: string
	heading: string
	description: string
	image: string
	imageAlt: string
	datePublished?: string
	dateModified: string
	about: string
	keywords: string[]
	body: string
	faq: { question: string; answer: string }[]
}

const siteUrl = 'https://arboniashop.ru'
const displayDate = (date: string) => new Intl.DateTimeFormat('ru-RU', {
	day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(date))

/** Позиция второго <h2>: перед ним заканчивается первый раздел статьи. -1, если разделов меньше двух. */
const secondSectionStart = (body: string): number => {
	const first = body.indexOf('<h2')
	if (first < 0) return -1
	return body.indexOf('<h2', first + 3)
}

const ClusterArticle: React.FC<{ article: ClusterArticleData }> = ({ article }) => {
	const url = `${siteUrl}/articles/${article.slug}`
	const strip = useContext(ArticleStripContext)
	const splitAt = strip && strip.compact ? secondSectionStart(article.body) : -1
	return (
		<Box>
			<Head><link key='canonical' rel='canonical' href={url} /></Head>
			<PageHeader title={article.title} description={article.description} image={article.image} type='article' />
			<PageTitle breadcrumbs={[
				{ title: 'Главная', link: '/' },
				{ title: 'Полезная информация', link: '/articles' },
				{ title: article.heading, link: `/articles/${article.slug}` },
			]} />
			<article className={css.article}>
				<h1>{article.heading}</h1>
				<p className={css.byline}>ArboniaShop · {article.datePublished === article.dateModified ? '' : 'Обновлено '}
					<time dateTime={article.dateModified}>{displayDate(article.dateModified)}</time>
				</p>
				<img className={css.image} src={article.image} alt={article.imageAlt} width={900} height={450} />
				{strip && splitAt > 0 ? (
					<>
						<div dangerouslySetInnerHTML={{ __html: article.body.slice(0, splitAt) }} />
						<ArticleProductStripCompact data={strip} />
						<div dangerouslySetInnerHTML={{ __html: article.body.slice(splitAt) }} />
					</>
				) : (
					<div dangerouslySetInnerHTML={{ __html: article.body }} />
				)}
			</article>
			<JsonLd data={{
				'@context': 'https://schema.org',
				'@type': 'Article',
				headline: article.heading,
				description: article.description,
				image: `${siteUrl}${article.image}`,
				datePublished: article.datePublished,
				dateModified: article.dateModified,
				mainEntityOfPage: { '@type': 'WebPage', '@id': url },
				about: article.about,
				keywords: article.keywords,
				author: { '@type': 'Organization', name: 'ArboniaShop', url: siteUrl },
				publisher: {
					'@type': 'Organization', name: 'ArboniaShop', url: siteUrl,
					logo: { '@type': 'ImageObject', url: `${siteUrl}/images/logo.png` },
				},
				inLanguage: 'ru-RU',
			}} />
			<JsonLd data={{
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				mainEntity: article.faq.map(item => ({
					'@type': 'Question', name: item.question,
					acceptedAnswer: { '@type': 'Answer', text: item.answer },
				})),
			}} />
		</Box>
	)
}

export default ClusterArticle
