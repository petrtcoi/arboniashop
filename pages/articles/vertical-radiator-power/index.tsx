import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/vertical-radiator-power.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('vertical-radiator-power')
