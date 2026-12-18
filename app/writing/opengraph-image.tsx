import { artwork, OG_SIZE, OG_TYPE, WRITING_ART } from "@/lib/og";

export const alt = "Usman sketches a homepage beside his two cats in Amsterdam.";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image() {
  return artwork(WRITING_ART);
}
