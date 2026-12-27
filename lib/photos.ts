/** Free-licence photography from Unsplash, served straight from its image CDN in the size each screen needs. */
export const PHOTOS = {
  sunset: { id: "1569706971306-de5d78f6418e", alt: "The sun setting over the rooftops of Lagos" },
  danfo: { id: "1573662766191-066ba9570a4b", alt: "Yellow danfo buses with their lights on in the Lagos rain" },
  planting: { id: "1562009058-f159df1d2608", alt: "Two farmers planting seeds by hand across a wide field" },
  produce: { id: "1577116730797-5d99b71d3946", alt: "Avocados, oranges and pineapples stacked at a market stall" },
  market: { id: "1785094165709-54fef69c2c4d", alt: "A busy Lagos street market seen from above" },
  code: { id: "1693495928043-0506d65d8a56", alt: "A laptop on a desk with design and code tools open" },
  skyline: { id: "1785094165599-7fe887d264d4", alt: "Towers and a crowded market street on Lagos Island in warm light" },
  night: { id: "1574612357719-5dd0a272afe2", alt: "Street lights along a wide Lagos road at dusk" },
} as const;
export type PhotoKey = keyof typeof PHOTOS;
export const src = (k: PhotoKey, w: number, q = 68) => `https://images.unsplash.com/photo-${PHOTOS[k].id}?auto=format&fit=crop&q=${q}&w=${w}`;
export const srcSet = (k: PhotoKey) => [480, 800, 1200, 1800, 2400].map((w) => `${src(k, w)} ${w}w`).join(", ");
