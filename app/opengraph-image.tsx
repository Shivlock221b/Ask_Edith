import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "EDITH • Industrial safety and maintenance co-pilot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Preview() {
  const image = await readFile(join(process.cwd(), "public", "field", "poster.jpg"));
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "black", alignItems: "center" }}>
      {/* The Open Graph renderer needs an embedded image. */}
      <img width="1200" height="675" alt={alt} src={"data:image/jpeg;base64," + image.toString("base64")} />
    </div>, size,
  );
}
