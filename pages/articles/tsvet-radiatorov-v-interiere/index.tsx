import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/tsvet-radiatorov-v-interiere.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('tsvet-radiatorov-v-interiere')
