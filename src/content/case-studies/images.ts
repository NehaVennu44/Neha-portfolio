export interface ImageSlotContent {
  /** Number from the image plan. */
  number: string;
  /** Project folder and file name, without the extension. */
  file: string;
  title: string;
  /** Describes the asset to supply, and is shown on the placeholder. */
  needed: string;
  alt: string;
  /** Width and height of the supplied file, so the page keeps its place while it loads. */
  size?: [number, number];
}

const files = import.meta.glob<string>('@/assets/case-studies/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const sources = new Map(
  Object.entries(files).map(([path, url]) => {
    const [folder, name] = path.split('/').slice(-2);
    return [`${folder}/${name.replace(/\.\w+$/, '')}`, url];
  }),
);

/** Returns undefined until the file exists, and its slot then shows a placeholder. */
export const getImage = (file: string) => sources.get(file);
