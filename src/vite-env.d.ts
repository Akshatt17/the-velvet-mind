/// <reference types="vite/client" />

// Images resized at build time by vite-imagetools.
declare module "*&as=picture" {
  const picture: import("@/lib/responsive-image").ImagetoolsPicture;
  export default picture;
}
