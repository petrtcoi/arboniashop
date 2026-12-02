import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/radiatory-arbonia-pod-okno.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('radiatory-arbonia-pod-okno')
