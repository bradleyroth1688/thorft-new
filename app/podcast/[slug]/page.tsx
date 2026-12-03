import Link from "next/link";
import type { Metadata } from "next";
import episodes from "@/data/episodes.json";
import blogPosts from "@/data/blog-posts.json";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/JsonLd";
import { Transcript, transcriptText } from "@/components/podcast/Transcript";
import { SignalCTA } from "@/components/ui/SignalCTA";
import { RelatedInsights } from "@/components/ui/RelatedInsights";
import { getRelatedInsights } from "@/lib/related-insights";
import { podcastEpisodeSchema, videoObjectSchema, breadcrumbSchema } from "@/data/schemas";

type Episode = (typeof episodes)[number] & {
  summary?: string;
  keyTopics?: string[];
  highlights?: string[];
};

export function generateStaticParams() {
  return episodes.map((ep) => ({ slug: ep.slug }));
}

function fmtDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, "").replace(/&[^;]+;/g, " ").trim();
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const ep = episodes.find((e) => e.slug === params.slug) as Episode | undefined;
  if (!ep) return {};
  const plainDesc = stripHtml(ep.description);
  return {
    title: `${ep.guest} (${ep.company}) — Behind the Ticker Podcast`,
    description: `Brad Roth interviews ${ep.guest} of ${ep.company} on the Behind the Ticker podcast. ${plainDesc.substring(0, 120)}`,
    alternates: { canonical: `https://thorft.com/podcast/${ep.slug}` },
    openGraph: {
      title: `${ep.guest} — Behind the Ticker with Brad Roth`,
      description: plainDesc.substring(0, 200),
      url: `https://thorft.com/podcast/${ep.slug}`,
      type: "article",
      ...(ep.youtubeId ? {
        images: [`https://i.ytimg.com/vi/${ep.youtubeId}/hqdefault.jpg`],
      } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${ep.guest} — Behind the Ticker Podcast`,
      description: plainDesc.substring(0, 200),
      ...(ep.youtubeId ? { images: [`https://i.ytimg.com/vi/${ep.youtubeId}/hqdefault.jpg`] } : {}),
    },
  };
}

export default function EpisodePage({ params }: { params: { slug: string } }) {
  const ep = (episodes as Episode[]).find((e) => e.slug === params.slug);
  if (!ep) notFound();

  const matchingPost = blogPosts.find(
    (p) => p.podcastSlug === ep.slug || p.slug === ep.slug
  );

  const sorted = [...(episodes as Episode[])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const currentIndex = sorted.findIndex((e) => e.slug === ep.slug);
  const prev = currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : null;
  const next = currentIndex > 0 ? sorted[currentIndex - 1] : null;

  // Episode pages rank for guest names, not for what advisors buy. These
  // contextual links route that traffic into the commercial articles.
  const related = getRelatedInsights(
    [ep.title, ep.company, ep.summary || "", ep.description || "",
     (ep.keyTopics || []).join(" ")].join(" ")
  );

  return (
    <>
      <JsonLd data={podcastEpisodeSchema({ ...ep, transcript: transcriptText(ep.slug) })} />
      {ep.youtubeId && (
        <JsonLd data={videoObjectSchema({
          title: ep.title,
          description: stripHtml(ep.description).substring(0, 300),
          youtubeId: ep.youtubeId,
          date: ep.date,
        })} />
      )}
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Podcast", url: "/podcast" },
        { name: ep.guest, url: `/podcast/${ep.slug}/` },
      ])} />

      {/* Hero */}
      <section className="gradient-navy text-white py-16 md:py-20">
        <div className="container-max mx-auto">
          <Link href="/podcast" className="text-gray-400 hover:text-gold-400 transition-colors text-sm mb-6 inline-block">
            &larr; All Episodes
          </Link>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Video/Audio Embed */}
            <div className="lg:col-span-3">
              {ep.youtubeId ? (
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${ep.youtubeId}`}
                    title={ep.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              ) : ep.audioUrl ? (
                <div className="rounded-xl overflow-hidden bg-navy-700 p-8 flex flex-col items-center justify-center aspect-video">
                  <img src="/images/podcast-logo.jpg" alt="Behind the Ticker" className="w-32 h-32 rounded-xl mb-6" />
                  <audio controls className="w-full max-w-lg" preload="none">
                    <source src={ep.audioUrl} type="audio/mpeg" />
                  </audio>
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden bg-navy-700 p-8 flex items-center justify-center aspect-video">
                  <img src="/images/podcast-logo.jpg" alt="Behind the Ticker" className="w-32 h-32 rounded-xl" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <span className="px-3 py-1 bg-gold-400/10 border border-gold-400/30 text-gold-400 rounded-full text-xs font-medium">
                Behind the Ticker
              </span>
              <h1 className="text-2xl md:text-3xl font-bold mt-4 mb-2">{ep.guest}</h1>
              {ep.company && (
                <p className="text-gold-400 font-medium text-lg mb-4">{ep.company}</p>
              )}
              <div className="flex items-center gap-3 text-sm text-gray-400 mb-6">
                <time dateTime={ep.date}>{fmtDate(ep.date)}</time>
                <span>&middot;</span>
                <span>{ep.duration}</span>
                <span>&middot;</span>
                <span>
                  Hosted by{" "}
                  <a href="https://bradroth.com/" className="text-gray-300 underline decoration-gold-400/40 hover:text-gold-400">
                    Brad Roth
                  </a>
                </span>
              </div>

              {/* Key Topics */}
              {ep.keyTopics && ep.keyTopics.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {ep.keyTopics.map((topic) => (
                    <span key={topic} className="px-2.5 py-1 bg-navy-700 text-gray-300 rounded-full text-xs font-medium border border-navy-600">
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              {/* Listen Links */}
              <div className="space-y-3">
                {ep.youtubeId && (
                  <a
                    href={`https://www.youtube.com/watch?v=${ep.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-gold-400 transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    Watch on YouTube
                  </a>
                )}
                {ep.audioUrl && (
                  <a
                    href={ep.audioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-gold-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
                    </svg>
                    Listen to Audio
                  </a>
                )}
                <a
                  href="https://open.spotify.com/show/1TJpgOAqctOCnjij9KTxNS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-gold-400 transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                  Listen on Spotify
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Episode Write-Up */}
      {matchingPost ? (
        <section className="section-padding bg-white">
          <div className="container-max mx-auto">
            <div className="max-w-4xl">
              <div
                className="prose prose-lg max-w-none text-gray-700
                  prose-headings:text-navy-800 prose-headings:font-bold
                  prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                  prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                  prose-p:leading-relaxed prose-p:mb-4
                  prose-blockquote:border-l-4 prose-blockquote:border-gold-400
                  prose-blockquote:bg-gold-50 prose-blockquote:py-4 prose-blockquote:px-6
                  prose-blockquote:rounded-r-lg prose-blockquote:not-italic
                  prose-blockquote:text-navy-700
                  prose-li:text-gray-700
                  prose-a:text-gold-600 prose-a:underline
                  prose-ul:my-4 prose-ul:space-y-2"
                dangerouslySetInnerHTML={{ __html: matchingPost.content }}
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="section-padding bg-white">
          <div className="container-max mx-auto">
            <div className="max-w-4xl">
              <div
                className="prose prose-lg max-w-none text-gray-600 [&_a]:text-gold-600 [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: ep.description }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Full transcript */}
      <Transcript slug={ep.slug} guest={ep.guest} />

      {/* Newsletter CTA */}
      <section className="section-padding bg-gray-50">
        <div className="container-max mx-auto">
          <div className="max-w-4xl">
            <SignalCTA variant="compact" />
            <RelatedInsights
              insights={related}
              heading="Related Reading"
              intro="Where this episode's themes show up in how THOR builds portfolios."
            />
          </div>
        </div>
      </section>

      {/* Prev/Next */}
      <section className="py-8 px-4 bg-white">
        <div className="container-max mx-auto">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            {prev ? (
              <Link href={`/podcast/${prev.slug}`} className="card group flex items-center gap-3 flex-1">
                <svg className="w-5 h-5 text-gray-400 group-hover:text-gold-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75" />
                </svg>
                <div>
                  <div className="text-xs text-gray-500">Previous Episode</div>
                  <div className="font-semibold text-navy-800 group-hover:text-gold-600 transition-colors">{prev.guest}</div>
                </div>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/podcast/${next.slug}`} className="card group flex items-center gap-3 flex-1 justify-end text-right">
                <div>
                  <div className="text-xs text-gray-500">Next Episode</div>
                  <div className="font-semibold text-navy-800 group-hover:text-gold-600 transition-colors">{next.guest}</div>
                </div>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-gold-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </>
  );
}
