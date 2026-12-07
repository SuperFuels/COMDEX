import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tradeCampaigns, tradeSlugs } from "@/lib/trade-campaigns";

const plumbingWorkflow = [
  {
    title: "Bring in the work",
    copy: "The owner wants more local repair jobs. The AI board helps choose who to reach, and Aion runs an email campaign and tracks the enquiries it brings in.",
  },
  {
    title: "Reply and book",
    copy: "A customer reports a recurring leak through the website. Aion asks for the address and a photo, checks the diary and books a visit so you can price the repair.",
  },
  {
    title: "Send the quote and manage the job",
    copy: "When you write up a quote, Aion sends it and follows up if the customer goes quiet. Once they accept, it books the job, keeps the job details together and confirms the appointment with the customer.",
  },
  {
    title: "Invoice, reconcile and follow through",
    copy: "Mark the job complete and Aion creates and sends the invoice. It chases overdue payments, matches incoming payments to invoices with Xero connected and handles customer queries and receipts.",
  },
];

const examples = [
  {
    title: "Bill for the extras",
    copy: "The customer agrees to two extra sockets on site. Once you record the change, Aion includes it in the invoice when the job is complete.",
    trade: "electricians",
  },
  {
    title: "Book the next boiler service",
    copy: "A landlord’s annual service is coming up. Aion sends the reminder, offers a slot and confirms the booking.",
    trade: "plumbers",
  },
  {
    title: "Follow up on a roof survey",
    copy: "A homeowner fills out your roof repair form. Aion asks for photos and books a survey, then follows up once your quote goes out.",
    trade: "roofers",
  },
] as const;

export default function UKTradesPage() {
  return (
    <>
      <Head>
        <title>Tessaris Si for UK Trades | AI that runs your day-to-day operations</title>
        <meta name="description" content="Aion runs day-to-day operations for UK trades, from marketing, website enquiries and bookings to job management, invoices and payment follow-up." />
        <link rel="canonical" href="https://tessaris.ai/for" />
      </Head>
      <div className="bg-[#f6f8fc] px-5 pb-14 pt-5 text-[#071329] sm:px-8 sm:pt-8">
        <div className="mx-auto max-w-[1176px]">
          <section className="grid overflow-hidden rounded-[28px] bg-[#0b245c] text-white md:grid-cols-[1.15fr_1fr]">
            <div className="self-center px-6 py-8 sm:px-10 sm:py-12">
              <p className="text-sm font-bold text-blue-200">Tessaris Si for UK trades</p>
              <h1 className="mt-3 max-w-xl text-balance text-4xl font-black leading-[1.06] tracking-tight lg:text-6xl">You do the work on site. Aion runs the work around it.</h1>
              <p className="mt-4 max-w-lg text-lg leading-7 text-blue-100">Aion is the AI that runs your day-to-day business operations. It brings in enquiries, replies to customers, books jobs and follows through until you’re paid. Spend fewer evenings catching up on admin and grow without having to build an office team.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="/waitlist?interest=setup" className="inline-flex items-center gap-2 !rounded-full !border-0 !bg-[#ffdc79] !px-6 !py-3 font-extrabold !text-[#14213b] hover:!bg-[#ffe7a5]">
                  Get help setting up <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a href="#trade-office" className="!border-0 !bg-transparent !px-0 font-bold !text-white underline">See Aion at work</a>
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
            <h2 id="trade-office" className="scroll-mt-5 text-3xl font-black tracking-tight">Follow a plumbing job from campaign to payment</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-700">
              Each event starts the next step. An enquiry starts a conversation, an accepted quote triggers a booking and a completed job triggers billing. Aion uses the tools you connect and the rules you set for what runs automatically or comes back to you for a decision.
            </p>
            <ol className="mt-6 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {plumbingWorkflow.map(({ title, copy }) => (
                <li key={title} className="rounded-2xl bg-white p-5">
                  <h3 className="text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 leading-6 text-slate-700">{copy}</p>
                </li>
              ))}
            </ol>
            <Link href="/#plumbing-story" className="mt-5 inline-flex items-center gap-2 !border-0 !bg-transparent !p-0 font-bold !text-blue-800 underline">
              Play the full plumbing story <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </section>

          <section className="mt-10" aria-labelledby="beyond-jobs">
            <h2 id="beyond-jobs" className="text-3xl font-black tracking-tight">What else Aion handles</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-extrabold">Customer enquiries and care</h3>
                <p className="mt-2 leading-6 text-slate-700">Aion works directly through your website, enquiry forms and connected email. It can book a quote visit or a job, answer questions and send updates while you’re on site. Phone answering can be set up too.</p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-extrabold">Marketing and sales</h3>
                <p className="mt-2 leading-6 text-slate-700">Aion runs email campaigns, keeps in touch with past customers and follows up with new leads to keep your diary moving.</p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-extrabold">HR and business advice</h3>
                <p className="mt-2 leading-6 text-slate-700">Automate routine HR admin and bring bigger decisions to your AI board of advisers. Aion coordinates the work that follows an agreed decision.</p>
              </article>
            </div>
          </section>

          <section className="mt-10" aria-labelledby="trade-examples">
            <h2 id="trade-examples" className="text-3xl font-black tracking-tight">See what Tessaris can take off your plate</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {examples.map(({ title, copy, trade }) => (
                <article key={trade} className="rounded-2xl border border-slate-200 bg-white p-6">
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
