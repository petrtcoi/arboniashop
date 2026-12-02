import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/arbonia-3030-vs-3037.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('arbonia-3030-vs-3037')
