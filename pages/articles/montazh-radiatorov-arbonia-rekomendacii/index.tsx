import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/montazh-radiatorov-arbonia-rekomendacii.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('montazh-radiatorov-arbonia-rekomendacii')
