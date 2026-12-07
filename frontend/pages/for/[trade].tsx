import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tradeCampaign, type TradeSlug } from "@/lib/trade-campaigns";

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: ["/for/plumbers", "/for/electricians"],
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ trade: TradeSlug }> = async ({ params }) => {
  const trade = params?.trade;
  if (trade !== "plumbers" && trade !== "electricians") return { notFound: true };
  return { props: { trade } };
};

const primaryLink = "inline-flex items-center justify-center gap-2 rounded-full !border-0 !bg-[#1748e5] !px-6 !py-3 font-extrabold !text-white hover:!bg-[#1039bc]";

export default function TradePage({ trade }: { trade: TradeSlug }) {
  const campaign = tradeCampaign(trade)!;
  const request = { pathname: "/waitlist", query: { interest: "setup", trade } };

  return (
    <>
      <Head>
        <title>{`Tessaris for ${campaign.label.toLowerCase()} | AI office support`}</title>
        <meta name="description" content={campaign.summary} />
        <link rel="canonical" href={`https://tessaris.ai/for/${trade}`} />
      </Head>
      <div className="text-[#071329]">
        <section className="border-b border-slate-200 bg-[#f4f7ff] px-5 py-12 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-sm font-bold text-blue-800">{campaign.audience}</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">{campaign.headline}</h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">{campaign.summary}</p>
              <div className="mt-7">
                <Link href={request} className={primaryLink}>Talk to us about setup <ArrowRight size={17} aria-hidden="true" /></Link>
              </div>
              <p className="mt-3 text-sm text-slate-600">Tell us what you want to automate first. We’ll confirm scope, availability and cost.</p>
            </div>
            <div className="rounded-3xl bg-[#071329] p-6 text-white sm:p-8">
              <p className="text-sm font-bold text-blue-200">Example workflow</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight">{campaign.example}</h2>
              <ol className="mt-6 divide-y divide-white/15">
                {campaign.workflow.map(([title, copy]) => (
                  <li key={title} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 leading-6 text-slate-300">{copy}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-black tracking-tight">Start with one job you want off your plate</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {campaign.priorities.map(([title, copy]) => (
                <div className="rounded-2xl border border-slate-200 p-6" key={title}>
                  <h3 className="text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 leading-6 text-slate-700">{copy}</p>
                </div>
              ))}
            </div>
            <section className="mt-10 rounded-2xl border border-[#d9afe6] bg-[#f8effb] p-6 sm:p-8" aria-labelledby="trade-setup">
              <h2 id="trade-setup" className="text-2xl font-black tracking-tight">Want our team to set it up?</h2>
              <p className="mt-2 max-w-3xl leading-7 text-slate-700">
                We agree what your starting setup covers before you pay. We’ll check which tools can connect, configure the agreed workflow and set the rules with you. You decide what can run automatically and what needs a check.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link href={request} className={primaryLink}>Request setup <ArrowRight size={17} aria-hidden="true" /></Link>
                <Link href="/setup" className="!border-0 !bg-transparent !px-0 font-bold !text-[#612574] underline">What setup includes</Link>
              </div>
            </section>
          </div>
        </section>
      </div>
    </>
  );
}
