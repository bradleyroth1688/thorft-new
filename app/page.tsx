import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/ui/FaqSection";
import { homeFaqs } from "@/data/faqs";
import articles from "@/data/articles.json";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/data/schemas";
import { LoopVideo } from "@/components/home/LoopVideo";

export const metadata: Metadata = {
  title: "THOR Financial Technologies | Model Portfolios for RIAs",
  description:
    "THOR Financial Technologies delivers systematic model portfolios and active ETFs for RIAs, powered by signal processing and risk-first investing.",
  alternates: { canonical: "https://thorft.com" },
};

const models = [
  {
    name: "Sector 100",
    description: "S&P 500 sector-based strategy with proprietary risk management. Equally weighted sectors with systematic de-risking to short-duration treasuries.",
    benchmark: "S&P 500",
    href: "/models/sector-100",
  },
  {
    name: "Low Volatility SDQ",
    description: "Three major U.S. index strategy with adaptive rotation and cascading risk-off positioning. Equally weighted with dynamic overweighting.",
    benchmark: "S&P 500",
    href: "/models/low-volatility-sdq",
  },
  {
    name: "International",
    description: "Global equity strategy trading the top countries by market capitalization. Equal weight with proprietary risk tiering across international markets.",
    benchmark: "Total World Stock",
    href: "/models/international",
  },
  {
    name: "Levered Index",
    description: "Enhanced index strategy using dual-signal framework for leveraged, standard, and buffered exposure to the S&P 500.",
    benchmark: "S&P 500",
    href: "/models/levered-index",
  },
  {
    name: "NextGen Stock",
    description: "Concentrated high-growth stock portfolio with 8\u201312 positions. Proprietary cascading de-risk from full equity to 100% short-duration treasuries.",
    benchmark: "Growth Innovation",
    href: "/models/nextgen-stock",
  },
  {
    name: "Dollar ALT",
    description: "Precious metals allocation strategy with 60% gold and 40% silver. Systematic risk management with dollar diversification exposure.",
    benchmark: "Precious Metals Basket",
    href: "/models/dollar-alt",
  },
];

const stats: { value: string; label: string; href?: string }[] = [
  { value: "6", label: "Model portfolios", href: "/models" },
  { value: "4", label: "ETFs on the NYSE", href: "/funds" },
  { value: "2020", label: "Live since", href: "/track-record" },
  { value: "100%", label: "Cash capability" },
];

const generations = [
  { era: "1970s on", name: "Cap-weighted beta", q: "Own the whole market, cheaply.", risk: "Always fully invested" },
  { era: "2000s on", name: "Smart beta", q: "What should the index own?", risk: "Always fully invested" },
  { era: "Now", name: "Engineered Beta", q: "How much risk should it hold, right now?", risk: "Exposure set by the signal" },
];

const pillars = [
  { k: "01", t: "Model portfolios", d: "Six model portfolios across domestic equity, international, leveraged, growth and alternatives. Each one runs on the same signal process.", href: "/models" },
  { k: "02", t: "ETFs on the NYSE", d: "Two Engineered Beta ETFs that track THOR's published indexes, and two actively managed, sub-advised multi-strategy ETFs.", href: "/funds" },
  { k: "03", t: "Research and education", d: "A published book, the Behind the Ticker podcast and a daily market note, written for the questions advisors ask before they allocate.", href: "/insights" },
];

const reasons = [
  { t: "Signal processing, not forecasts", d: "The system reads the market's own price behaviour. It filters out noise and acts on confirmed changes in trend." },
  { t: "It can go to 100% cash", d: "Most strategies stay fully invested. THOR models can move entirely to short-duration treasuries when trends break across the board." },
  { t: "Risk first", d: "Every strategy starts with the loss it is built to avoid. Losses compound against you: a 40% loss needs a 67% gain to get back to even." },
  { t: "Rules, not reactions", d: "Written rules replace decisions made under stress. The same inputs give the same action, every time." },
];

const press = ["ETF.com", "Schwab Network", "InvestmentNews", "Yahoo Finance", "FinTech TV", "NYSE"];

export default function HomePage() {
  const featuredInsights = [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }])} />
      <JsonLd data={faqSchema(homeFaqs)} />
      <JsonLd data={webPageSchema({
        name: "THOR Financial Technologies — Technology-Driven Investment Solutions for Advisors",
        description: "THOR Financial Technologies provides proprietary, technology-driven model portfolios and ETFs for registered investment advisors. Systematic strategies powered by signal processing with the ability to go to 100% cash.",
        url: "/",
      })} />

      <article className="bg-ink-950 text-frost">
        {/* Hero: the gold wave from the Engineered Beta film */}
        <section className="relative isolate min-h-[88vh] flex flex-col justify-end overflow-hidden" aria-label="Hero">
          <LoopVideo src="/media/home/wave.mp4" poster="/media/home/wave.jpg" eager className="-z-20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/95 via-ink-950/70 to-ink-950/10" />
          <div className="absolute inset-0 -z-10 bg-ink-950/55 md:hidden" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink-950 to-transparent" />
          <div className="container-max mx-auto w-full px-4 md:px-8 pt-40 pb-14">
            <p className="text-oath text-xs md:text-sm font-bold tracking-[0.35em] mb-6">ENGINEERED BETA</p>
            <h1 className="font-display text-[2.6rem] leading-[1.05] md:text-7xl md:leading-[1.02] font-medium max-w-4xl tracking-tight">
              Smart beta changed what an index owns.{" "}
              <em className="text-oath not-italic md:italic">Engineered Beta changes how much risk it holds.</em>
            </h1>
            <p className="mt-7 text-lg md:text-xl text-steel max-w-2xl leading-relaxed">
              THOR applies signal processing, the engineering behind noise cancellation, radar and GPS, to index exposure. Rules-based model portfolios and ETFs that change total risk only when a change in trend is confirmed.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href="https://thorft.com/call?s=home" className="inline-flex items-center justify-center rounded-full bg-oath px-8 py-4 font-semibold text-ink-900 hover:bg-[#E2C27A] transition-colors">
                Book a call with Brad Roth
              </a>
              <a href="#film" className="inline-flex items-center justify-center gap-3 rounded-full border border-frost/30 px-8 py-4 font-semibold text-frost hover:border-oath hover:text-oath transition-colors">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-frost/10 text-[10px]">&#9654;</span>
                Watch the film
              </a>
            </div>
            <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-ink-500/60 bg-ink-500/40 backdrop-blur-md">
              {stats.map((s) => {
                const inner = (
                  <>
                    <dt className="order-2 text-xs md:text-sm text-steel mt-1">{s.label}</dt>
                    <dd className="order-1 font-display text-3xl md:text-4xl text-frost">{s.value}</dd>
                  </>
                );
                return s.href ? (
                  <Link key={s.label} href={s.href} className="flex flex-col bg-ink-900/70 px-6 py-5 hover:bg-ink-800/80 transition-colors">{inner}</Link>
                ) : (
                  <div key={s.label} className="flex flex-col bg-ink-900/70 px-6 py-5">{inner}</div>
                );
              })}
            </dl>
          </div>
        </section>

        {/* The film */}
        <section id="film" className="px-4 md:px-8 py-20 md:py-28 scroll-mt-20" aria-label="Engineered Beta film">
          <div className="container-max mx-auto grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <p className="text-oath text-xs font-bold tracking-[0.35em] mb-4">THE FILM</p>
              <h2 className="font-display text-4xl md:text-5xl leading-tight">The static index problem, in three minutes.</h2>
              <p className="mt-5 text-steel leading-relaxed">
                Every index decides what to own, then holds it through everything. The film shows what engineering already solved, the four tests that define Engineered Beta, and how two published THOR indexes apply them.
              </p>
              <Link href="/engineered-beta" className="mt-6 inline-flex text-oath font-semibold hover:underline underline-offset-4">Read the four tests &rarr;</Link>
            </div>
            <div className="lg:col-span-8">
              <div className="relative overflow-hidden rounded-2xl border border-ink-500/70 shadow-[0_40px_120px_-40px_rgba(212,175,94,0.35)]">
                <video className="block w-full aspect-video bg-ink-900" src="/media/home/engineered-beta-film-v1.2.mp4" poster="/media/home/engineered-beta-film-v1.2.jpg" controls playsInline preload="none" />
              </div>
              <p className="mt-3 text-xs text-steel/70">Scenes are AI-generated illustrations. Index graphics illustrate published index rules or use computer-generated data and are not actual or hypothetical performance.</p>
            </div>
          </div>
        </section>

        {/* Three generations of beta, over the oscilloscope */}
        <section className="relative isolate overflow-hidden px-4 md:px-8 py-20 md:py-28" aria-label="Engineered Beta">
          <LoopVideo src="/media/home/scope.mp4" poster="/media/home/scope.jpg" className="-z-20 opacity-90" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/20" />
          <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink-950 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-ink-950 to-transparent" />
          <div className="container-max mx-auto">
            <div className="max-w-3xl">
              <p className="text-oath text-xs font-bold tracking-[0.35em] mb-4">A NEW CATEGORY</p>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">How much risk should an index hold, <em className="text-oath">right now?</em></h2>
              <p className="mt-6 text-lg text-steel leading-relaxed">
                Engineered Beta is rules-based index exposure that uses signal processing to separate trend from noise, and changes total risk only when a change in trend is confirmed.
              </p>
            </div>
            <div className="mt-14 grid md:grid-cols-3 gap-5">
              {generations.map((g, i) => (
                <div key={g.name} className={`rounded-2xl p-7 backdrop-blur-md border ${i === 2 ? "border-oath bg-ink-800/80 shadow-[0_0_60px_-20px_rgba(212,175,94,0.6)]" : "border-ink-500/70 bg-ink-900/70"}`}>
                  <p className={`text-[11px] font-bold tracking-[0.3em] ${i === 2 ? "text-oath" : "text-steel"}`}>{g.era.toUpperCase()}</p>
                  <h3 className="mt-2 font-display text-3xl">{g.name}</h3>
                  <p className="mt-4 text-steel">{g.q}</p>
                  <p className={`mt-6 border-t pt-4 text-sm font-semibold ${i === 2 ? "border-oath/40 text-oath" : "border-ink-500 text-steel/80"}`}>{g.risk}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-6 items-center">
              <Link href="/engineered-beta" className="inline-flex items-center justify-center rounded-full bg-frost px-7 py-3.5 font-semibold text-ink-900 hover:bg-white transition-colors">What is Engineered Beta?</Link>
              <Link href="/engineered-beta#whitepaper" className="text-oath font-semibold hover:underline underline-offset-4">Get the white paper &rarr;</Link>
            </div>
          </div>
        </section>

        {/* What we do */}
        <section className="bg-ivory text-ink-900 px-4 md:px-8 py-20 md:py-28" aria-label="What We Do">
          <div className="container-max mx-auto">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <p className="text-oath-600 text-xs font-bold tracking-[0.35em] mb-4">WHAT WE DO</p>
                <h2 className="font-display text-4xl md:text-5xl leading-tight">One signal process. Three ways to use it.</h2>
                <p className="mt-5 text-ink-600 leading-relaxed">THOR Financial Technologies builds systematic investment solutions for advisors. We help advisors manage risk, reduce behavioural bias and deliver consistent client outcomes.</p>
              </div>
              <div className="lg:col-span-8 grid sm:grid-cols-3 gap-5">
                {pillars.map((p) => (
                  <Link key={p.k} href={p.href} className="group flex flex-col rounded-2xl bg-white p-7 border border-ink-900/5 hover:border-oath transition-colors">
                    <span className="font-display text-oath-600 text-lg">{p.k}</span>
                    <h3 className="mt-3 text-xl font-semibold">{p.t}</h3>
                    <p className="mt-3 text-sm text-ink-600 leading-relaxed flex-1">{p.d}</p>
                    <span className="mt-6 text-sm font-semibold text-ink-900 group-hover:text-oath-600 transition-colors">Explore &rarr;</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Model portfolios */}
        <section className="px-4 md:px-8 py-20 md:py-28" aria-label="Model Portfolios">
          <div className="container-max mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-oath text-xs font-bold tracking-[0.35em] mb-4">MODEL PORTFOLIOS</p>
                <h2 className="font-display text-4xl md:text-5xl leading-tight">Six adaptive models.</h2>
                <p className="mt-4 text-steel">Each has its own risk and return profile. All run on THOR&apos;s proprietary signal processing.</p>
              </div>
              <Link href="/models" className="text-oath font-semibold hover:underline underline-offset-4">All models &rarr;</Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-2xl border border-ink-600 bg-ink-600">
              {models.map((model) => (
                <Link key={model.name} href={model.href} className="group bg-ink-900 p-8 hover:bg-ink-800 transition-colors">
                  <div className="flex items-start justify-between">
                    <h3 className="font-display text-2xl group-hover:text-oath transition-colors">{model.name}</h3>
                    <span className="text-steel group-hover:text-oath group-hover:translate-x-1 transition-all">&rarr;</span>
                  </div>
                  <p className="mt-4 text-sm text-steel leading-relaxed">{model.description}</p>
                  <p className="mt-6 text-[11px] font-bold tracking-[0.25em] text-steel/70">BENCHMARK · {model.benchmark.toUpperCase()}</p>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-xs text-steel/70">
              All model performance is hypothetical and net of 0.49% management fee. Past performance is not indicative of future results.
              See <Link href="/disclosures" className="text-oath underline">full disclosures</Link>.
            </p>
          </div>
        </section>

        {/* Why THOR, over the sunrise */}
        <section className="relative isolate overflow-hidden px-4 md:px-8 py-20 md:py-32" aria-label="Why THOR Is Different">
          <LoopVideo src="/media/home/sunrise.mp4" poster="/media/home/sunrise.jpg" className="-z-20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
          <div className="container-max mx-auto grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-oath text-xs font-bold tracking-[0.35em] mb-4">WHY THOR IS DIFFERENT</p>
              <h2 className="font-display text-4xl md:text-5xl leading-tight mb-10">Built to step aside when trends break.</h2>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
                {reasons.map((r) => (
                  <div key={r.t} className="border-l-2 border-oath/70 pl-5">
                    <h3 className="font-semibold text-lg">{r.t}</h3>
                    <p className="mt-2 text-sm text-steel leading-relaxed">{r.d}</p>
                  </div>
                ))}
              </div>
            </div>
            <figure className="rounded-2xl border border-frost/15 bg-ink-900/60 p-9 backdrop-blur-xl">
              <blockquote className="font-display text-2xl md:text-3xl leading-snug">
                &ldquo;Every other industry has embraced technology to improve outcomes. Financial services hasn&apos;t. It&apos;s time that changed.&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/brad-roth-headshot.jpg" alt="Brad Roth" className="h-12 w-12 rounded-full object-cover ring-2 ring-oath/60" />
                <div>
                  <div className="font-semibold">Brad Roth</div>
                  <div className="text-sm text-steel">Founder &amp; CIO, THOR Financial Technologies</div>
                </div>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Press */}
        <section className="border-y border-ink-600 px-4 md:px-8 py-10" aria-label="Featured In">
          <div className="container-max mx-auto flex flex-col md:flex-row md:items-center gap-6">
            <p className="text-[11px] font-bold tracking-[0.35em] text-steel md:w-48 shrink-0">FEATURED ON</p>
            <div className="flex flex-wrap gap-x-10 gap-y-3 text-lg font-semibold text-steel/80">
              {press.map((p) => <span key={p} className="hover:text-oath transition-colors">{p}</span>)}
            </div>
          </div>
        </section>

        {/* Insights */}
        <section className="bg-ivory text-ink-900 px-4 md:px-8 py-20 md:py-28" aria-label="Insights">
          <div className="container-max mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-oath-600 text-xs font-bold tracking-[0.35em] mb-4">INSIGHTS FOR ADVISORS</p>
                <h2 className="font-display text-4xl md:text-5xl leading-tight">How systematic risk management works, what it costs, and where it fails.</h2>
              </div>
              <Link href="/insights" className="font-semibold text-ink-900 hover:text-oath-600 shrink-0">Read all insights &rarr;</Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {featuredInsights.map((a) => (
                <Link key={a.slug} href={`/insights/${a.slug}`} className="group flex flex-col rounded-2xl bg-white p-7 border border-ink-900/5 hover:border-oath transition-colors">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-oath-600">{a.category}</span>
                  <h3 className="mt-3 font-display text-2xl leading-snug group-hover:text-oath-600 transition-colors">{a.title}</h3>
                  <p className="mt-3 text-ink-600 text-sm flex-1 line-clamp-4">{a.excerpt}</p>
                  <span className="mt-5 text-xs text-ink-500">{a.readTime}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Book, podcast, newsletter */}
        <section className="px-4 md:px-8 py-20 md:py-28" aria-label="Book, Podcast and Newsletter">
          <div className="container-max mx-auto grid md:grid-cols-3 gap-5">
            <div className="flex flex-col rounded-2xl border border-ink-600 bg-ink-900 p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/book-cover.png" alt="Little Reasons, Big Consequences" className="h-28 w-auto self-start rounded shadow-lg" />
              <p className="mt-6 text-[11px] font-bold tracking-[0.3em] text-oath">THE BOOK</p>
              <h3 className="mt-2 font-display text-2xl">Little Reasons, Big Consequences</h3>
              <p className="mt-3 text-sm text-steel flex-1">Why your investment returns stink, and what to do about it. Twelve chapters on the behavioural pitfalls that destroy wealth.</p>
              <Link href="/book" className="mt-6 font-semibold text-oath hover:underline underline-offset-4">Learn more &rarr;</Link>
            </div>
            <div className="flex flex-col rounded-2xl border border-ink-600 bg-ink-900 p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/podcast-logo.jpg" alt="Behind the Ticker Podcast" className="h-28 w-28 rounded-xl object-cover shadow-lg" />
              <p className="mt-6 text-[11px] font-bold tracking-[0.3em] text-oath">PODCAST</p>
              <h3 className="mt-2 font-display text-2xl">Behind the Ticker</h3>
              <p className="mt-3 text-sm text-steel flex-1">Conversations with the people building today&apos;s most innovative ETFs. Strategy, structure and the stories behind each fund.</p>
              <Link href="/podcast" className="mt-6 font-semibold text-oath hover:underline underline-offset-4">Listen now &rarr;</Link>
            </div>
            <div className="relative isolate flex flex-col overflow-hidden rounded-2xl border border-oath/60 p-8">
              <LoopVideo src="/media/home/radar.mp4" poster="/media/home/radar.jpg" className="-z-20 opacity-50" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/40" />
              <p className="mt-auto text-[11px] font-bold tracking-[0.3em] text-oath">DAILY MARKET NOTE</p>
              <h3 className="mt-2 font-display text-3xl">The Signal</h3>
              <p className="mt-3 text-sm text-frost/80">The CIO&apos;s view on what matters, every weekday before the open. Free.</p>
              <a href="https://thorft.beehiiv.com" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center rounded-full bg-oath px-6 py-3 font-semibold text-ink-900 hover:bg-[#E2C27A] transition-colors">Subscribe free &rarr;</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <div className="bg-ivory text-ink-900">
          <FaqSection faqs={homeFaqs} className="bg-ivory" />
        </div>

        {/* CTA */}
        <section className="relative isolate overflow-hidden px-4 md:px-8 py-24 md:py-32 text-center" aria-label="Call to Action">
          <LoopVideo src="/media/home/wave.mp4" poster="/media/home/wave.jpg" className="-z-20 opacity-40" />
          <div className="absolute inset-0 -z-10 bg-ink-950/75" />
          <div className="container-max mx-auto max-w-3xl">
            <h2 className="font-display text-4xl md:text-6xl leading-tight">See the rules for yourself.</h2>
            <p className="mt-6 text-lg text-steel">Fifteen minutes with Brad Roth on the index rules and where Engineered Beta fits in your models.</p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://thorft.com/call?s=home" className="inline-flex items-center justify-center rounded-full bg-oath px-8 py-4 font-semibold text-ink-900 hover:bg-[#E2C27A] transition-colors">Book a call</a>
              <Link href="/resources" className="inline-flex items-center justify-center rounded-full border border-frost/30 px-8 py-4 font-semibold hover:border-oath hover:text-oath transition-colors">Advisor resources</Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
