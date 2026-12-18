import { artwork, OG_SIZE, OG_TYPE } from "@/lib/og";
import { OG_IMAGE } from "@/lib/site";

export const alt = OG_IMAGE.alt;
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image() {
  // Match the homepage cover's bottom edge so the extra sky is cropped first.
  return artwork("assets/soft-knit-cover.webp", "south");
}
