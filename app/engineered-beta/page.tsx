import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import WhitepaperForm from "@/components/WhitepaperForm";
import { breadcrumbSchema, webPageSchema } from "@/data/schemas";

const TITLE = "Engineered Beta — Index Exposure That Changes How Much Risk It Holds";
const DESC =
  "Engineered Beta is rules-based index exposure that uses signal processing to separate trend from noise, and changes total risk only when a change in trend is confirmed. Read the four tests and the white paper.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://thorft.com/engineered-beta" },
  openGraph: { title: TITLE, description: DESC, url: "https://thorft.com/engineered-beta", type: "website",
    images: [{ url: "https://thorft.com/images/whitepaper-og.png", width: 1200, height: 600, alt: "Engineered Beta" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://thorft.com/images/whitepaper-og.png"] },
};

const generations = [
  { era: "1970s on", name: "Cap-weighted beta", q: "Own the whole market, cheaply.", solved: "Cost and access", risk: "Always fully invested" },
  { era: "Mid-2000s on", name: "Smart beta", q: "What should the index own?", solved: "Market-cap bias", risk: "Always fully invested" },
  { era: "Now", name: "Engineered Beta", q: "How much risk should it hold now?", solved: "Static risk", risk: "Exposure set by the signal" },
];

const tests = [
  { n: "1", t: "It is a published, rules-based index.", d: "The rules are written down and repeatable. No person decides each move." },
  { n: "2", t: "It reads a signal, not a forecast.", d: "It works from the market's own price behaviour. It makes no economic, earnings or rate calls." },
  { n: "3", t: "It acts on confirmed turns.", d: "One bad day does not move it. It waits for a structural turn in the filtered signal." },
  { n: "4", t: "It can change total risk.", d: "It can reduce equity exposure, up to a full move to cash equivalents, not only rotate between stocks." },
];

type Mark = "y" | "n" | "na" | "v";
const matrix: { name: string; cells: Mark[]; hl?: boolean }[] = [
  { name: "Cap-weighted index", cells: ["y", "na", "na", "n"] },
  { name: "Smart beta and low volatility", cells: ["y", "na", "na", "n"] },
  { name: "Discretionary active overlay", cells: ["n", "n", "v", "y"] },
  { name: "Simple trend rule (moving-average cross)", cells: ["y", "y", "n", "y"] },
  { name: "Engineered Beta", cells: ["y", "y", "y", "y"], hl: true },
];

const steps = [
  { n: "01", t: "Smooth", d: "A momentum transform turns raw daily prices into a bounded wave that keeps the underlying strength and drops much of the day-to-day randomness." },
  { n: "02", t: "Filter", d: "Filters taken from signal processing remove the slow drift and the fast noise. What is left is the cycle: a smooth line with clear peaks and troughs." },
  { n: "03", t: "Confirm", d: "The system acts when the line's direction changes and that change holds. A trough that has formed signals risk-on. A peak that has formed signals risk-off." },
  { n: "04", t: "Allocate", d: "Each index applies the signal to its own building blocks, by rule. When every part is risk-off, the index can move fully to cash equivalents." },
];

function MarkCell({ m }: { m: Mark }) {
  if (m === "y") return <span className="text-gold-600 text-xl font-bold" aria-label="passes">✓</span>;
  if (m === "n") return <span className="text-red-500 text-xl font-bold" aria-label="fails">✕</span>;
  if (m === "v") return <span className="text-gray-500 text-sm">Varies</span>;
  return <span className="text-gray-400 text-sm">n/a</span>;
}

export default function EngineeredBetaPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Engineered Beta", url: "/engineered-beta" }])} />
      <JsonLd data={webPageSchema({ name: "Engineered Beta", description: DESC, url: "/engineered-beta" })} />

      {/* Hero */}
      <section className="gradient-navy text-white py-20 md:py-28">
        <div className="container-max mx-auto">
          <span className="inline-block px-4 py-1.5 bg-gold-400/10 border border-gold-400/30 text-gold-400 rounded-full text-sm font-medium mb-6">
            A new category
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight max-w-4xl">
            Engineered <span className="text-gold-400">Beta</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-200 max-w-4xl mb-6 leading-snug">
            Smart beta changed what an index owns. <span className="text-gold-400">Engineered Beta changes how much risk it holds, and when.</span>
          </p>
          <p className="text-lg text-gray-300 max-w-3xl mb-10 leading-relaxed">
            Rules-based index exposure that uses signal processing, the engineering behind noise cancellation, radar and GPS, to separate trend from noise. It changes total risk only when a change in trend is confirmed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#whitepaper" className="btn-primary text-lg px-8 py-4">Read the white paper</a>
            <a href="https://thorft.com/call?s=engineered-beta" className="btn-outline text-lg px-8 py-4">Talk to Brad Roth</a>
          </div>
        </div>
      </section>

      {/* The static index problem */}
      <section className="section-padding bg-white">
        <div className="container-max mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-gold-600 font-semibold tracking-widest text-sm mb-3">THE STATIC INDEX PROBLEM</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-6">Every index has the same blind spot</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              An index decides what to own. Then it holds that exposure through every market, good or bad. A static index cannot tell a real change in trend from daily noise, so it holds full exposure through both.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Smart beta improved what an index owns. It did not change how much risk an index holds. A low-volatility index is still fully invested on the worst day of a crash. It lowers the volatility of the ride. It does not change the size of the exposure.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Losses compound against you: a 40% loss needs a 67% gain just to return to even. And the investor often does not hold through the worst days. Selling near a low and buying back late turns a temporary loss into a permanent one.
            </p>
          </div>
          <div className="grid gap-4">
            {generations.map((g, i) => (
              <div key={g.name} className={`rounded-2xl p-6 border-2 ${i === 2 ? "border-gold-400 bg-navy-800 text-white" : "border-navy-100 bg-white"}`}>
                <div className={`text-xs font-bold tracking-widest mb-1 ${i === 2 ? "text-gold-400" : "text-gray-500"}`}>{g.era.toUpperCase()}</div>
                <div className={`text-2xl font-bold mb-2 ${i === 2 ? "text-white" : "text-navy-800"}`}>{g.name}</div>
                <div className={`text-sm ${i === 2 ? "text-gray-300" : "text-gray-600"}`}>
                  <b>Question:</b> {g.q} &nbsp;·&nbsp; <b>Solved:</b> {g.solved} &nbsp;·&nbsp; <b>Risk:</b> {g.risk}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Definition + four tests */}
      <section className="section-padding bg-gray-50">
        <div className="container-max mx-auto">
          <div className="max-w-4xl mx-auto bg-navy-800 text-white rounded-2xl p-8 md:p-10 mb-14">
            <p className="text-gold-400 font-semibold tracking-widest text-sm mb-3">DEFINITION</p>
            <p className="text-2xl md:text-3xl leading-snug">
              Engineered Beta is rules-based index exposure that uses signal processing to separate trend from noise, and changes total risk only when a change in trend is confirmed.
            </p>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-4 text-center">The four tests</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">A strategy belongs to the category only if it passes all four.</p>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-14">
            {tests.map((t) => (
              <div key={t.n} className="card flex gap-5">
                <div className="w-11 h-11 rounded-full bg-navy-800 text-gold-400 font-bold flex items-center justify-center flex-shrink-0">{t.n}</div>
                <div>
                  <h3 className="font-bold text-navy-800 text-lg mb-1">{t.t}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{t.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full text-left bg-white rounded-xl overflow-hidden border border-navy-100">
              <thead className="bg-navy-800 text-white text-sm">
                <tr>
                  <th className="p-4">Approach</th>
                  <th className="p-4 text-center">Published, rules-based index</th>
                  <th className="p-4 text-center">Signal, not forecast</th>
                  <th className="p-4 text-center">Acts on confirmed turns</th>
                  <th className="p-4 text-center">Can change total risk</th>
                </tr>
              </thead>
              <tbody>
                {matrix.map((r) => (
                  <tr key={r.name} className={`border-t border-navy-100 ${r.hl ? "bg-gold-400/10 font-bold text-navy-800" : "text-gray-700"}`}>
                    <td className="p-4">{r.name}</td>
                    {r.cells.map((c, k) => <td key={k} className="p-4 text-center"><MarkCell m={c} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm text-gray-600 mt-4">
              The third test separates Engineered Beta from simple trend following. A moving-average cross reacts when price touches a line. Engineered Beta first converts price into a filtered wave, then waits for the wave itself to turn.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-white">
        <div className="container-max mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-4 text-center">How it works</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">
            A price chart is a waveform: a trend, cycles and a lot of noise. Engineers have treated signals like this for decades. This describes the method, not the proprietary settings.
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.n} className={`rounded-2xl p-6 ${i === 2 ? "bg-navy-800 text-white" : "bg-gray-50 border border-navy-100"}`}>
                <div className="text-gold-500 font-bold text-sm mb-1">{s.n}</div>
                <h3 className={`text-xl font-bold mb-3 ${i === 2 ? "text-white" : "text-navy-800"}`}>{s.t}</h3>
                <p className={`text-sm leading-relaxed ${i === 2 ? "text-gray-300" : "text-gray-600"}`}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In practice */}
      <section className="section-padding bg-gray-50">
        <div className="container-max mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-4 text-center">Engineered Beta in practice</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
            THOR has applied this method in separately managed accounts since 2020. Two published indexes, calculated by Index One, apply it to familiar building blocks.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card">
              <h3 className="text-2xl font-bold text-navy-800 mb-2">THOR SDQ Rotation Index</h3>
              <p className="text-sm text-gold-600 font-semibold mb-4">S&amp;P 500 · Dow Jones Industrial Average · Nasdaq-100</p>
              <p className="text-gray-700 leading-relaxed">
                The signal decides which of the three major U.S. indexes to hold. When one turns off, the index concentrates in the two still working and stays fully invested. Cash enters only when a second index confirms the first. When all three are risk-off, the index can hold cash equivalents in full.
              </p>
            </div>
            <div className="card">
              <h3 className="text-2xl font-bold text-navy-800 mb-2">THOR Equal Weight Low Volatility Index</h3>
              <p className="text-sm text-gold-600 font-semibold mb-4">Ten S&amp;P 500 sectors, equal weighted</p>
              <p className="text-gray-700 leading-relaxed">
                The signal reads each sector separately. Sectors in confirmed uptrends share the weight. Sectors in confirmed downtrends are removed. Low volatility is the building block, and the signal decides how much of it to hold.
              </p>
            </div>
          </div>
          <p className="text-center mt-8"><Link href="/funds" className="text-gold-600 underline font-semibold">See the ETFs that track these indexes</Link></p>
        </div>
      </section>

      {/* Fit + limits */}
      <section className="section-padding bg-white">
        <div className="container-max mx-auto grid md:grid-cols-2 gap-10 max-w-5xl">
          <div>
            <h2 className="text-3xl font-bold text-navy-800 mb-6">Where it fits</h2>
            <ul className="space-y-4 text-gray-700">
              <li><b className="text-navy-800">A core complement.</b> The cap-weighted core keeps full market exposure. The Engineered Beta sleeve can step aside when trends break.</li>
              <li><b className="text-navy-800">Clients near or in retirement.</b> A deep loss early in retirement does the most lasting harm. A sleeve that can cut exposure in a sustained decline addresses that risk directly.</li>
              <li><b className="text-navy-800">An upgrade to a low-volatility sleeve.</b> Keep the smoother ride and add the ability to reduce total exposure.</li>
              <li><b className="text-navy-800">A behavioural anchor.</b> A part of the portfolio that is already designed to respond can make the rest easier to hold.</li>
            </ul>
          </div>
          <div className="bg-gray-50 border border-navy-100 rounded-2xl p-8">
            <p className="text-gold-600 font-semibold tracking-widest text-sm mb-3">WHAT IT DOES NOT DO</p>
            <p className="text-gray-700 leading-relaxed">
              Engineered Beta reacts to confirmed turns. It does not predict them, so it will not exit at the exact top or return at the exact bottom. It works best in large, sustained moves. In choppy, sideways markets, with repeated swings of moderate size, it can lag a static index.
            </p>
          </div>
        </div>
      </section>

      {/* White paper */}
      <section id="whitepaper" className="section-padding bg-gray-50">
        <div className="container-max mx-auto">
          <div className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-block px-3 py-1 bg-gold-400 text-navy-800 rounded text-xs font-bold mb-4">WHITE PAPER</span>
                <h2 className="text-3xl font-bold mb-4">The Static Index Problem: Why Investing Needs Engineered Beta</h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Brad Roth, Founder and CIO. Ten pages: three generations of beta, the static index problem, what engineering already solved, the four tests, how it works, and where it fits in a portfolio.
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-8 border border-white/10">
                <WhitepaperForm paper="static-index-problem" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + disclosure */}
      <section className="section-padding bg-white">
        <div className="container-max mx-auto text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-navy-800 mb-4">See the index rules for yourself</h2>
          <p className="text-gray-600 mb-8">Fifteen minutes with Brad Roth, founder and CIO of THOR, on the index rules and where Engineered Beta fits in your models.</p>
          <a href="https://thorft.com/call?s=engineered-beta" className="btn-primary text-lg px-8 py-4">Book a call</a>
          <p className="text-xs text-gray-500 leading-relaxed mt-12 text-left">
            For informational and educational purposes only; not investment advice or an offer of any security. The THOR SDQ Rotation Index and the THOR Equal Weight Low Volatility Index are rules-based indexes owned and developed by THOR Financial Technologies, LLC and calculated by Index One. It is not possible to invest directly in an index, and index information does not reflect fees, expenses or transaction costs. A rules-based process does not ensure a profit or protect against loss. A strategy that can move to cash equivalents may lag a rising market. The 40% / 67% figure is arithmetic and is not based on any index, fund or market data. &quot;Engineered Beta&quot; is used as a descriptive name for a category of strategies. See <Link href="/disclosures" className="underline">Disclosures</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
