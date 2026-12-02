import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/low-models.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('low-models')
