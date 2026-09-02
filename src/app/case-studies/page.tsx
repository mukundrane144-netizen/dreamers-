import { TapeAccordion } from "@/components/TapeAccordion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function CaseStudiesPage() {
  return (
    <main className="bg-void text-paper min-h-screen pt-16">
      <Header />
      <div className="pt-12 pb-20">
        <TapeAccordion />
      </div>
      <Footer />
    </main>
  );
}
