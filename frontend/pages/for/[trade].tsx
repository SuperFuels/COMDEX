import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { ArrowRight, Check, ClipboardList, ReceiptText } from "lucide-react";
import { ElectriciansSections } from "@/components/trades/ElectriciansSections";
import { TradeHero, tradeEyebrow, tradeHeading, tradePrimaryLink, tradeTextLink, tradeWidth } from "@/components/trades/TradeLanding";
import { isTradeSlug, tradeCampaigns, tradeSlugs, type TradeSlug } from "@/lib/trade-campaigns";

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: tradeSlugs.map((trade) => ({ params: { trade } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ trade: TradeSlug }> = async ({ params }) => {
  const trade = params?.trade;
  if (!isTradeSlug(trade)) return { notFound: true };
  return { props: { trade } };
};

const priorityIcons = [ClipboardList, Check, ReceiptText];

export default function TradePage({ trade }: { trade: TradeSlug }) {
  const isElectricians = trade === "electricians";
  const campaign = tradeCampaigns[trade];
  const { headline, emphasis } = campaign;
  const request = { pathname: "/waitlist", query: { interest: "setup", trade } };

  return (
    <>
      <Head>
        <title>{`Tessaris for ${campaign.label.toLowerCase()} | AI back office`}</title>
        <meta name="description" content={campaign.summary} />
        <link rel="canonical" href={`https://tessaris.ai/for/${trade}`} />
      </Head>
      <div className="bg-white text-[#071329]">
        <TradeHero
          audience={campaign.audience}
          headline={headline}
          emphasis={emphasis}
          summary={campaign.summary}
          photo={`/trades/${trade}.webp`}
          photoAlt={campaign.photoAlt}
          breadcrumb={
            <nav aria-label="Trades" className="flex flex-wrap items-center gap-2 pt-3 text-sm font-semibold text-slate-600 sm:pt-5">
              <Link href="/for" className={tradeTextLink}>All UK trades</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{campaign.label}</span>
            </nav>
          }
        >
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href={request} className={tradePrimaryLink}>
              Get help setting up <ArrowRight size={18} aria-hidden="true" />
            </Link>
            {isElectricians && <a href="#electrical-job" className={tradeTextLink}>See Si run a job</a>}
          </div>
          <p className="mt-3 text-sm text-slate-600">Free to ask. We agree the setup price with you first.</p>
        </TradeHero>

        {isElectricians ? <ElectriciansSections /> : (
          <>
            <section className="py-12 sm:py-20" aria-labelledby="trade-priorities">
              <div className={tradeWidth}>
                <h2 id="trade-priorities" className={tradeHeading}>What Si takes care of</h2>
                <div className="mt-7 grid gap-6 md:grid-cols-3 md:gap-8 lg:mt-10">
                  {campaign.priorities.map(([title, copy], index) => {
                    const Icon = priorityIcons[index];
                    return (
                      <article className="border-t border-slate-200 pt-5" key={title}>
                        <Icon className="mb-4 text-[#1748e5]" size={24} aria-hidden="true" />
                        <h3 className="text-xl font-extrabold">{title}</h3>
                        <p className="mt-2 leading-7 text-slate-600">{copy}</p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="border-y border-slate-200 bg-[#f7f9fc] py-12 sm:py-20" aria-labelledby="trade-example">
              <div className={`grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-20 ${tradeWidth}`}>
                <div>
                  <p className={tradeEyebrow}>Example job</p>
                  <h2 id="trade-example" className={`mt-3 ${tradeHeading}`}>{campaign.example}</h2>
                  <p className="mt-4 max-w-prose text-lg leading-8 text-slate-600">{campaign.exampleNote}</p>
                </div>
                <ol className="list-none divide-y divide-slate-200 border-y border-slate-200">
                  {campaign.workflow.map(([title, copy]) => (
                    <li key={title} className="py-4 sm:py-5">
                      <h3 className="text-lg font-extrabold">{title}</h3>
                      <p className="mt-1 leading-7 text-slate-600">{copy}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </>
        )}

        <section className="bg-[#071329] py-12 text-white sm:py-16" aria-labelledby="trade-setup">
          <div className={`grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 ${tradeWidth}`}>
            <div>
              <h2 id="trade-setup" className={tradeHeading}>Want our team to set it up?</h2>
              <p className="mt-4 max-w-3xl leading-7 text-slate-300">
                Tell us which parts of the back office you want Si to run. We’ll agree what to connect, what Si can do automatically and what needs your sign-off. You’ll know the price before you pay.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href={request} className={tradePrimaryLink}>Request setup <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/setup" className="inline-flex min-h-11 items-center !border-0 !bg-transparent !p-0 font-bold !text-white underline hover:!text-blue-200">What setup includes</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
