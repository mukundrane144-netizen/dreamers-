import { work } from "@/content/work";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CaseFrame } from "@/components/CaseFrame";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return work.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = work.find((item) => item.slug === slug);

  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${caseStudy.title} | Dreamers`,
    description: caseStudy.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = work.find((item) => item.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="bg-void text-paper min-h-screen pt-16">
      <Header />

      <div className="px-5 md:px-10 pt-12 pb-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <h1 className="font-display text-5xl md:text-7xl mb-6">
              {caseStudy.title}
            </h1>
            <p className="text-xl text-paper/70 mb-4">{caseStudy.summary}</p>
            <div className="flex flex-wrap gap-2">
              {caseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/10 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {caseStudy.metrics.map((metric, idx) => (
              <div key={idx} className="bg-white/5 p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {metric.value}
                </div>
                <div className="text-sm text-paper/60">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-12">
            <section>
              <h2 className="text-3xl font-display mb-4">Objective</h2>
              <p className="text-paper/80 mb-3">{caseStudy.objective}</p>
              <p className="text-paper/80">{caseStudy.secondary}</p>
            </section>

            <section>
              <h2 className="text-3xl font-display mb-4">Challenges</h2>
              <ul className="space-y-2">
                {caseStudy.challenges.map((challenge, idx) => (
                  <li key={idx} className="text-paper/80 flex gap-3">
                    <span className="text-white/50">•</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-display mb-4">Strategy</h2>
              <ul className="space-y-2">
                {caseStudy.strategy.map((point, idx) => (
                  <li key={idx} className="text-paper/80 flex gap-3">
                    <span className="text-white/50">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-display mb-4">Results</h2>
              <ul className="space-y-2">
                {caseStudy.results.map((result, idx) => (
                  <li key={idx} className="text-paper/80 flex gap-3">
                    <span className="text-white/50">•</span>
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </section>

            {caseStudy.visuals.length > 0 && (
              <section>
                <h2 className="text-3xl font-display mb-4">Visuals</h2>
                <div className="space-y-4">
                  {caseStudy.visuals.map((visual, idx) => (
                    <CaseFrame
                      key={idx}
                      src={visual}
                      alt={`${caseStudy.title} - Visual ${idx + 1}`}
                      className="h-auto"
                    />
                  ))}
                </div>
              </section>
            )}

            {caseStudy.deckHref && (
              <section>
                <a
                  href={caseStudy.deckHref}
                  className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {caseStudy.deckLabel}
                </a>
              </section>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
