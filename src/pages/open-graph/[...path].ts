import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';
import { fetchBrandFont } from './_fetchFont';

const brandFont = await fetchBrandFont();

const entries = await getCollection('docs');
const pages = Object.fromEntries(entries.map(({ id, data }) => [id, data]));

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_, data) => {
    return {
      title: data.title,
      description: data.description,
      logo: {
        path: './src/pages/open-graph/_assets/logo.png',
      },
      border: { width: 32, side: 'inline-start' },
      padding: 80,
      bgImage: {
        path: `./src/pages/open-graph/_assets/background.png`,
      },
      font: {
        title: {
          size: 72,
          lineHeight: 1.2,
          families: ['Obviously', 'Inter'],
          weight: 'Medium',
          color: [255, 255, 255],
        },
        description: {
          size: 42,
          lineHeight: 1.2,
          families: ['Inter'],
          weight: 'Normal',
          color: [199, 191, 201],
        },
      },
      fonts: [
        brandFont,
        './src/pages/open-graph/_assets/inter-400-normal.ttf',
        './src/pages/open-graph/_assets/inter-500-normal.ttf',
      ].filter((val): val is string => typeof val === 'string'),
    };
  },
});
