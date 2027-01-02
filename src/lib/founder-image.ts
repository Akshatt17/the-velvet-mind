import portrait from "@/assets/dr-niharika-bhaskar.jpg?w=192;480;960&format=webp&quality=80&as=picture";
import { toResponsiveImage } from "@/lib/responsive-image";

/** Dr. Niharika's portrait: small for the round crops, large for About. */
export const drNiharika = toResponsiveImage(portrait);
