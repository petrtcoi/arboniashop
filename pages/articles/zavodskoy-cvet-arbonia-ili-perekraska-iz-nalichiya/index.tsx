import ClusterArticle from '../../../components/articles/ClusterArticle'
import article from '../../../data/articles/zavodskoy-cvet-arbonia-ili-perekraska-iz-nalichiya.json'
import { getArticleStaticProps } from '../../../utils/articleStrip'

const ArticlePage = () => <ClusterArticle article={article} />

export default ArticlePage

export const getStaticProps = getArticleStaticProps('zavodskoy-cvet-arbonia-ili-perekraska-iz-nalichiya')
