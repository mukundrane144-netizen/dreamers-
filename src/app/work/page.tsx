import { ContentLibrary } from "@/components/ContentLibrary";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getBrandShots } from "@/lib/getBrandShots";

export default function WorkPage() {
  const brandShots = getBrandShots();

  return (
    <main className="bg-void text-paper min-h-screen pt-16">
      <Header />
      <ContentLibrary brandShots={brandShots} />
      <Footer />
    </main>
  );
}
