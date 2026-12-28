import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const articles = (await getCollection('articles', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: 'Cross-Strait Observatory Research',
    description: 'Independent research and education on Taiwan, mainland China, and the Indo-Pacific.',
    site: context.site,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}research/${article.data.slug}/`,
      categories: article.data.tags,
      author: article.data.author,
    })),
    customData: '<language>en</language>',
  });
}
