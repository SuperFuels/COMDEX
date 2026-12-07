import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ClipboardList, Droplets, ReceiptText, Zap } from "lucide-react";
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

const trades = [
  { slug: "electricians", label: "Electricians", icon: Zap },
  { slug: "plumbers", label: "Plumbing & heating", icon: Droplets },
] as const;

const priorityIcons = [ClipboardList, Check, ReceiptText];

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
      <div className="bg-[#f6f8fc] text-[#071329]">
        <div className="mx-auto max-w-[1240px] px-5 pt-5 sm:px-8 sm:pt-7">
          <nav aria-label="Choose your trade" className="mb-5 flex flex-wrap items-center gap-2 sm:mb-7 sm:gap-3">
            <span className="mr-1 text-sm font-bold text-slate-600">Choose your trade</span>
            {trades.map(({ slug, label, icon: Icon }) => (
              <Link
                key={slug}
                href={`/for/${slug}`}
                aria-current={slug === trade ? "page" : undefined}
                className={`inline-flex items-center gap-2 !rounded-full !px-4 !py-2 text-sm font-bold ${slug === trade ? "!border-[#1748e5] !bg-[#e4edff] !text-[#1236a0]" : "!border-slate-300 !bg-white !text-[#071329] hover:!bg-blue-50"}`}
              >
                <Icon size={16} aria-hidden="true" />{label}
              </Link>
            ))}
          </nav>

          <section className="grid overflow-hidden rounded-[28px] bg-[#0b245c] text-white md:grid-cols-[1.05fr_1fr]">
            <div className="self-center px-6 py-8 sm:px-10 sm:py-12 lg:px-12">
              <p className="text-sm font-bold text-[#bcd5ff]">{campaign.audience}</p>
              <h1 className="mt-3 max-w-xl text-balance text-4xl font-black leading-[1.06] tracking-[-.04em] lg:text-6xl">{campaign.headline}</h1>
              <p className="mt-4 max-w-md text-lg leading-7 text-blue-100">{campaign.summary}</p>
              <div className="mt-6">
                <Link href={request} className="inline-flex items-center justify-center gap-2 !rounded-full !border-0 !bg-[#ffdc79] !px-6 !py-3 font-extrabold !text-[#14213b] hover:!bg-[#ffe7a5]">
                  Get help setting up <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-3 text-sm text-blue-100">Free to ask. We agree the setup price with you first.</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#233e60] md:aspect-auto md:min-h-[410px]">
              <Image src={`/trades/${trade}.webp`} alt={campaign.photoAlt} fill priority sizes="(min-width: 1240px) 600px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </section>
        </div>

        <section className="px-5 py-10 sm:px-8 sm:py-14">
          <div className="mx-auto max-w-[1176px]">
            <h2 className="text-3xl font-black tracking-tight">What can we take off your plate?</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {campaign.priorities.map(([title, copy], index) => {
                const Icon = priorityIcons[index];
                return (
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6" key={title}>
                    <div className="mb-3 inline-flex rounded-xl bg-blue-50 p-2.5 text-blue-800"><Icon size={21} aria-hidden="true" /></div>
                    <h3 className="text-lg font-extrabold">{title}</h3>
                    <p className="mt-1 leading-6 text-slate-700">{copy}</p>
                  </div>
                );
              })}
            </div>
            <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8" aria-labelledby="trade-example">
              <p className="text-sm font-bold text-blue-800">Example job</p>
              <h2 id="trade-example" className="mt-1 text-2xl font-black tracking-tight">{campaign.example}</h2>
              <p className="mt-2 text-slate-700">{campaign.exampleNote}</p>
              <ol className="mt-5 grid gap-3 sm:grid-cols-3">
                {campaign.workflow.map(([title, copy]) => (
                  <li key={title} className="rounded-xl bg-[#f2f6ff] p-4">
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 leading-6 text-slate-700">{copy}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section className="mt-10 rounded-2xl border border-[#d9afe6] bg-[#f8effb] p-6 sm:p-8" aria-labelledby="trade-setup">
              <h2 id="trade-setup" className="text-2xl font-black tracking-tight">Want our team to set it up?</h2>
              <p className="mt-2 max-w-3xl leading-7 text-slate-700">
                Tell us what’s taking up your evenings. We’ll check what can connect, agree the price and set up the first job with you. You decide what happens automatically.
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
