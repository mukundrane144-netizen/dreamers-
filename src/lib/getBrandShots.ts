import fs from "fs";
import path from "path";

export function getBrandShots(): string[] {
  const brandShotsDir = path.join(process.cwd(), "public/brand-shots");

  if (!fs.existsSync(brandShotsDir)) {
    return [];
  }

  const files = fs.readdirSync(brandShotsDir);

  const validExtensions = /\.(jpg|jpeg|png|gif|webp|mp4|mov|webm)$/i;

  return files
    .filter((file) => validExtensions.test(file))
    .map((file) => `/brand-shots/${file}`)
    .sort();
}
