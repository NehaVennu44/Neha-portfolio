/** Works out whether the surface under the pointer is light or dark. */

const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
probe.canvas.width = probe.canvas.height = 1;

const colorCache = new Map<string, { luminance: number; alpha: number }>();
const imageCache = new WeakMap<HTMLImageElement, Uint8ClampedArray | null>();
const IMAGE_GRID = 24;

const luminanceOf = (r: number, g: number, b: number) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

/** Lets the canvas parse the colour, so every CSS colour format works. */
function readColor(color: string) {
  let result = colorCache.get(color);
  if (!result) {
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = color;
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
    result = { luminance: luminanceOf(r, g, b), alpha: a / 255 };
    colorCache.set(color, result);
  }
  return result;
}

/** Reads the image at the pointer from a small cached copy. */
function readImage(image: HTMLImageElement, x: number, y: number) {
  if (!image.complete || !image.naturalWidth) return null;

  let pixels = imageCache.get(image);
  if (pixels === undefined) {
    try {
      const context = document.createElement('canvas').getContext('2d')!;
      context.canvas.width = context.canvas.height = IMAGE_GRID;
      context.drawImage(image, 0, 0, IMAGE_GRID, IMAGE_GRID);
      pixels = context.getImageData(0, 0, IMAGE_GRID, IMAGE_GRID).data;
    } catch {
      pixels = null;
    }
    imageCache.set(image, pixels);
  }
  if (!pixels) return null;

  const box = image.getBoundingClientRect();
  const cell = (offset: number, size: number) =>
    Math.min(IMAGE_GRID - 1, Math.max(0, Math.floor((offset / size) * IMAGE_GRID)));
  const index = (cell(y - box.top, box.height) * IMAGE_GRID + cell(x - box.left, box.width)) * 4;
  // See-through parts of an image take the tone of whatever is behind it
  if (pixels[index + 3] < 128) return null;
  return luminanceOf(pixels[index], pixels[index + 1], pixels[index + 2]);
}

export function isLightSurface(target: Element | null, x: number, y: number) {
  for (let element = target; element; element = element.parentElement) {
    if (element instanceof HTMLImageElement) {
      const luminance = readImage(element, x, y);
      if (luminance !== null) return luminance > 0.45;
    }
    const { luminance, alpha } = readColor(getComputedStyle(element).backgroundColor);
    if (alpha >= 0.45) return luminance > 0.45;
  }
  return false;
}
