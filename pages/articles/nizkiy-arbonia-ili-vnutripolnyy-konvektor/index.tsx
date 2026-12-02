import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/articles/nizkiy-arbonia-ili-vnutripolnyy-konvektor.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('nizkiy-arbonia-ili-vnutripolnyy-konvektor')
