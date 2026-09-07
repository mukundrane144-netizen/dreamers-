import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Mark } from "@/components/Mark";
import { site } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get In Touch",
  description: `Start a project with ${site.name}.`,
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="site-rail-offset mx-auto max-w-3xl bg-void px-5 pt-24 pb-24 md:px-10">
        <h1 className="font-display text-5xl italic md:text-7xl mb-8">
          We're always up for a good coffee chat
        </h1>
        <p className="text-paper/80 text-lg mb-8">
          Have a dream? Let's bring it to life!
        </p>
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSew0HMH_pkqLl3QEQ_yO2RFp9xsjyyZWfvMEd0dYwpShS5v6g/viewform"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 min-w-[9.5rem] items-center justify-center rounded-[var(--radius-btn)] px-7 text-[13px] font-medium tracking-[0.04em] text-void hover:opacity-90 shadow-lg"
          style={{ backgroundColor: "#F7F2E6" }}
        >
          Let's Get Started
        </a>
      </main>
      <Footer />
    </>
  );
}
