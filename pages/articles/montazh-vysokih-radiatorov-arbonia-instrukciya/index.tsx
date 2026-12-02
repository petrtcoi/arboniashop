import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/montazh-vysokih-radiatorov-arbonia-instrukciya.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('montazh-vysokih-radiatorov-arbonia-instrukciya')
