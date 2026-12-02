import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/article-revisions/trubchatye-radiatory-dlya-kvartiry.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('trubchatye-radiatory-dlya-kvartiry')
