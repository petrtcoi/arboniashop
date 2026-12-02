import "../styles/globals.css";
import type { AppProps } from "next/app";
import { AppCacheProvider } from "@mui/material-nextjs/v16-pagesRouter";

import ArticleProductStrip, {
  ArticleStripContext,
  ArticleStripData,
} from "../components/articles/ArticleProductStrip";
import Layout from "../components/layout/layout";

// AppCacheProvider: один Emotion-кэш на сервере и в браузере — стили MUI
// отдаются в <head> при SSR, классы при гидратации совпадают (React #418).
function MyApp(props: AppProps) {
  const { Component, pageProps } = props;
  // Блок «Радиаторы Arbonia в наличии» в конце статьи: данные приходят из
  // getStaticProps статьи (utils/articleStrip.ts), значит блок есть в SSG-HTML.
  const articleStrip: ArticleStripData | null =
    (pageProps as { articleStrip?: ArticleStripData }).articleStrip ?? null;
  return (
    <AppCacheProvider {...props}>
      <Layout>
        <ArticleStripContext.Provider value={articleStrip}>
          <Component {...pageProps} />
          {articleStrip && <ArticleProductStrip data={articleStrip} />}
        </ArticleStripContext.Provider>
      </Layout>
    </AppCacheProvider>
  );
}

export default MyApp;
