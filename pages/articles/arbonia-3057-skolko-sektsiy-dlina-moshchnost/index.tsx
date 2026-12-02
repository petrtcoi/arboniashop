import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/articles/arbonia-3057-skolko-sektsiy-dlina-moshchnost.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('arbonia-3057-skolko-sektsiy-dlina-moshchnost')
