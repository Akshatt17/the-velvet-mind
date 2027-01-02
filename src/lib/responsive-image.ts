/** Props for an img that let the browser pick the smallest sharp-enough file. */
export interface ResponsiveImage {
  src: string;
  srcSet?: string;
  width?: number;
  height?: number;
}

/** What vite-imagetools returns for `as=picture`. */
export interface ImagetoolsPicture {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

export const toResponsiveImage = ({
  sources,
  img,
}: ImagetoolsPicture): ResponsiveImage => ({
  src: img.src,
  srcSet: Object.values(sources)[0],
  width: img.w,
  height: img.h,
});

/** Re-keys an `import.meta.glob` result by bare filename, as the JSON data uses. */
export const imagesByFilename = (
  modules: Record<string, ImagetoolsPicture>,
): Record<string, ResponsiveImage> =>
  Object.fromEntries(
    Object.entries(modules).map(([path, picture]) => [
      path.split("/").pop() ?? path,
      toResponsiveImage(picture),
    ]),
  );
