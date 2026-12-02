import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/montazh-arbonia-2180-na-gkl.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('montazh-arbonia-2180-na-gkl')
