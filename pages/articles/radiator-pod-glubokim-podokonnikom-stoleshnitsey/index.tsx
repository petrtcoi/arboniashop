import { NextPage } from 'next'
import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/articles/radiator-pod-glubokim-podokonnikom-stoleshnitsey.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage: NextPage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('radiator-pod-glubokim-podokonnikom-stoleshnitsey')
