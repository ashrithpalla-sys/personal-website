import { ImageResponse } from "next/og";
import { buildOgElement, OG_SIZE } from "@/lib/og-image";

export const alt = "Ashrith Palla — Builder. Researcher. Programmer.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(buildOgElement(), size);
}
