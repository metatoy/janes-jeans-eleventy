import { money } from './src/_lib/format.mjs';

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ public: '/' });
  eleventyConfig.addPassthroughCopy({ 'src/styles': 'styles' });
  eleventyConfig.addFilter('money', money);
  eleventyConfig.addFilter('first', (list, n) => list.slice(0, n));
  eleventyConfig.addFilter('newWashes', (list) => list.filter((p) => p.badge === 'new wash').slice(0, 4));
  eleventyConfig.addFilter('related', (list, slug) => list.filter((p) => p.slug !== slug).slice(0, 3));
  eleventyConfig.addFilter('reverse', (list) => [...list].reverse());
  eleventyConfig.addFilter('paragraphs', (text) => text.split('\n\n'));
  return { dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' } };
}
