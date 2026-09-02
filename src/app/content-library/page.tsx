import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContentLibrary } from "@/components/ContentLibrary";
import { ContentLibraryPreloader } from "@/components/ContentLibraryPreloader";
import fs from "fs";
import path from "path";

export default function ContentLibraryPage() {
  let brandShots: string[] = [];
  try {
    const dir = path.join(process.cwd(), "public", "brand-shots");
    const files = fs.readdirSync(dir);

    const seen = new Set<string>();
    brandShots = files
      .filter((f) => f.match(/\.(png|jpg|jpeg|gif|webp|mp4|mov|webm)$/i))
      .filter((f) => !f.toLowerCase().includes("untitled design"))
      .filter((f) => {
        const normalized = f.toLowerCase().replace(/\.[a-z0-9]+$/i, "");
        if (seen.has(normalized)) {
          return false;
        }
        seen.add(normalized);
        return true;
      })
      .map((f) => `/brand-shots/${f}`);
  } catch (e) {
    console.error("Error reading brand-shots directory:", e);
  }

  return (
    <main className="bg-void text-paper min-h-[100dvh] flex flex-col">
      <ContentLibraryPreloader images={brandShots} />
      <Header />
      <div className="flex-1 pt-12">
        <ContentLibrary brandShots={brandShots} />
      </div>
      <Footer />
    </main>
  );
}
