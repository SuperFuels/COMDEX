import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardList, ReceiptText } from "lucide-react";
import { tradeCampaigns, tradeSlugs } from "@/lib/trade-campaigns";

const officeFlow = [
  {
    title: "New enquiries",
    copy: "Si picks up new enquiries from connected channels, follows up for the details and books jobs into your diary within your rules.",
  },
  {
    title: "Quotes and follow-ups",
    copy: "You price the work. Si gets your quote ready to send and follows up if the customer goes quiet.",
  },
  {
    title: "Invoices and payments",
    copy: "When a job is marked done, Si prepares the invoice from the job details and follows up on overdue payments.",
  },
  {
    title: "Sales and marketing",
    copy: "Si keeps leads moving, follows up with past customers and prepares and schedules campaigns you’ve agreed.",
  },
];

const examples = [
  {
    icon: ClipboardList,
    title: "Chase the quote",
    copy: "A boiler quote hasn’t had a reply. Tessaris can draft a reminder and follow the schedule you agree.",
    trade: "plumbers",
  },
  {
    icon: ReceiptText,
    title: "Bill for the extras",
    copy: "Two extra sockets were agreed on site. Keep the approval with the job and carry the charge into the invoice draft.",
    trade: "electricians",
  },
  {
    icon: CalendarDays,
    title: "Remember the next service",
    copy: "A landlord’s boiler service is due. Flag the date and get a booking reminder ready.",
    trade: "gas-engineers",
  },
] as const;

export default function UKTradesPage() {
  return (
    <>
      <Head>
        <title>Tessaris for UK Trades | Your AI back office</title>
        <meta name="description" content="Tessaris runs the office work for UK trades, from new enquiries and bookings to quotes, invoices and payment follow-ups." />
        <link rel="canonical" href="https://tessaris.ai/for" />
      </Head>
      <div className="bg-[#f6f8fc] px-5 pb-14 pt-5 text-[#071329] sm:px-8 sm:pt-8">
        <div className="mx-auto max-w-[1176px]">
          <section className="grid overflow-hidden rounded-[28px] bg-[#0b245c] text-white md:grid-cols-[1.15fr_1fr]">
            <div className="self-center px-6 py-8 sm:px-10 sm:py-12">
              <p className="text-sm font-bold text-blue-200">Tessaris for UK trades</p>
              <h1 className="mt-3 max-w-xl text-balance text-4xl font-black leading-[1.06] tracking-tight lg:text-6xl">Finish the job. Keep your evening.</h1>
              <p className="mt-4 max-w-md text-lg leading-7 text-blue-100">Tessaris runs the office while you’re on the tools. New enquiries get followed up, jobs get booked, quotes get chased and late payments get reminders. Take on more work without having to hire someone just to keep up with the admin.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="/waitlist?interest=setup" className="inline-flex items-center gap-2 !rounded-full !border-0 !bg-[#ffdc79] !px-6 !py-3 font-extrabold !text-[#14213b] hover:!bg-[#ffe7a5]">
                  Get help setting up <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a href="#choose-your-trade" className="!border-0 !bg-transparent !px-0 font-bold !text-white underline">Find your trade</a>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[370px]">
              <Image src="/trades/electricians.webp" alt={tradeCampaigns.electricians.photoAlt} fill priority sizes="(min-width: 1240px) 560px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </section>

          <section id="choose-your-trade" className="mt-9 scroll-mt-5" aria-labelledby="trade-picker-title">
            <h2 id="trade-picker-title" className="text-3xl font-black tracking-tight">Find your trade</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {tradeSlugs.map((trade) => (
                <Link key={trade} href={`/for/${trade}`} className="group flex min-w-0 items-center justify-between gap-2 !rounded-xl !border-slate-200 !bg-white !px-3 !py-4 font-bold !text-[#071329] hover:!border-blue-400 hover:!bg-blue-50 sm:!px-5">
                  <span>{tradeCampaigns[trade].label}</span>
                  <ArrowRight className="shrink-0 text-blue-700" size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-10 rounded-[28px] border border-blue-100 bg-[#eaf1ff] p-6 sm:p-8" aria-labelledby="trade-office">
            <h2 id="trade-office" className="text-3xl font-black tracking-tight">From first enquiry to getting paid</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-700">
              Si is the superintelligence behind Tessaris. It coordinates the office work as it comes in, using the tools you connect. You set the rules once for what runs automatically and what comes back to you for approval.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {officeFlow.map(({ title, copy }) => (
                <article key={title} className="rounded-2xl bg-white p-5">
                  <h3 className="text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 leading-6 text-slate-700">{copy}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10" aria-labelledby="trade-examples">
            <h2 id="trade-examples" className="text-3xl font-black tracking-tight">See what Tessaris can take off your plate</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {examples.map(({ icon: Icon, title, copy, trade }) => (
                <article key={trade} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <Icon className="mb-3 text-blue-700" size={24} aria-hidden="true" />
                  <h3 className="text-xl font-extrabold">{title}</h3>
                  <p className="mt-2 leading-6 text-slate-700">{copy}</p>
                  <Link href={`/for/${trade}`} className="mt-4 inline-flex !border-0 !bg-transparent !p-0 font-bold !text-blue-800 underline">See it for {tradeCampaigns[trade].label.toLowerCase()}</Link>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10 rounded-2xl border border-[#d9afe6] bg-[#f8effb] p-6 sm:p-8" aria-labelledby="trades-setup">
            <h2 id="trades-setup" className="text-2xl font-black tracking-tight">Need a hand getting set up?</h2>
            <p className="mt-2 max-w-2xl leading-7 text-slate-700">Any UK trade can enquire. Tell us what’s taking up your time and we’ll agree what we can set up and what it will cost before you pay.</p>
            <Link href="/waitlist?interest=setup" className="mt-5 inline-flex items-center gap-2 !rounded-full !border-0 !bg-[#612574] !px-6 !py-3 font-extrabold !text-white hover:!bg-[#491956]">
              Talk to us about setup <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
