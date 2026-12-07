import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TradeHero, tradeHeading, tradePrimaryLink, tradeTextLink, tradeWidth } from "@/components/trades/TradeLanding";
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
      <div className="bg-white text-[#071329]">
        <TradeHero
          audience="Tessaris Si for UK trades"
          headline="You do the work on site."
          emphasis="Aion runs the back office."
          summary="Once Aion is connected to your business, a new enquiry can reach your diary while you’re still on a job. Aion replies to customers, follows up quotes, sends invoices when work is complete and chases late payments. You do the trade and decide what Aion can handle on its own."
          photo="/trades/electricians.webp"
          photoAlt={tradeCampaigns.electricians.photoAlt}
        >
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/waitlist?interest=setup" className={tradePrimaryLink}>
              Get help setting up <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="#trade-office" className={tradeTextLink}>See Aion at work</a>
          </div>
        </TradeHero>

        <section id="choose-your-trade" className="bg-[#071329] py-10 text-white sm:py-14" aria-labelledby="trade-picker-title">
          <div className={tradeWidth}>
            <h2 id="trade-picker-title" className="text-2xl font-black tracking-tight sm:text-3xl">Find your trade</h2>
            <div className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {tradeSlugs.map((trade) => (
                <Link key={trade} href={`/for/${trade}`} className="group flex min-h-14 items-center justify-between gap-3 !rounded-none !border-0 !border-t !border-white/15 !bg-transparent !px-0 !py-3 text-left font-bold !text-white hover:!text-blue-200">
                  <span>{tradeCampaigns[trade].label}</span>
                  <ArrowRight className="shrink-0 text-blue-300 transition-transform group-hover:translate-x-1" size={17} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-20" aria-labelledby="trade-office">
          <div className={tradeWidth}>
            <div className="grid items-end gap-4 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
              <h2 id="trade-office" className={`scroll-mt-5 ${tradeHeading}`}>
                Follow a plumbing job <span className="text-[#1748e5]">from campaign to payment</span>
              </h2>
              <p className="max-w-prose text-lg leading-8 text-slate-600">
                Each event starts the next step. An enquiry starts a conversation, an accepted quote triggers a booking and a completed job triggers billing. Aion uses the tools you connect and the rules you set for what runs automatically or comes back to you for a decision.
              </p>
            </div>
            <ol className="mt-7 grid list-none gap-x-10 gap-y-5 border-t border-slate-200 pt-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
              {plumbingWorkflow.map(({ title, copy }) => (
                <li key={title}>
                  <h3 className="text-xl font-extrabold">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{copy}</p>
                </li>
              ))}
            </ol>
            <Link href="/#plumbing-story" className={`mt-6 ${tradeTextLink}`}>
              Play the full plumbing story <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-[#f7f9fc] py-12 sm:py-20" aria-labelledby="beyond-jobs">
          <div className={`grid gap-7 lg:grid-cols-[.85fr_1.15fr] lg:gap-20 ${tradeWidth}`}>
            <h2 id="beyond-jobs" className={tradeHeading}>What else Aion handles</h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              <article className="py-5">
                <h3 className="text-xl font-extrabold">Customer enquiries and care</h3>
                <p className="mt-2 leading-7 text-slate-600">Aion works directly through your website, enquiry forms and connected email. It can book a quote visit or a job, answer questions and send updates while you’re on site. Phone answering can be set up too.</p>
              </article>
              <article className="py-5">
                <h3 className="text-xl font-extrabold">Marketing and sales</h3>
                <p className="mt-2 leading-7 text-slate-600">Aion runs email campaigns, keeps in touch with past customers and follows up with new leads to keep your diary moving.</p>
              </article>
              <article className="py-5">
                <h3 className="text-xl font-extrabold">HR and business advice</h3>
                <p className="mt-2 leading-7 text-slate-600">Automate routine HR admin and bring bigger decisions to your AI board of advisers. Aion coordinates the work that follows an agreed decision.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-20" aria-labelledby="trade-examples">
          <div className={tradeWidth}>
            <h2 id="trade-examples" className={tradeHeading}>See what Tessaris can take off your plate</h2>
            <div className="mt-7 grid gap-8 md:grid-cols-3 lg:mt-10">
              {examples.map(({ title, copy, trade }) => (
                <article key={trade}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-blue-50">
                    <Image src={`/trades/${trade}.webp`} alt={tradeCampaigns[trade].photoAlt} fill sizes="(min-width: 1480px) 440px, (min-width: 768px) 31vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{copy}</p>
                  <Link href={`/for/${trade}`} className={`mt-2 ${tradeTextLink}`}>See it for {tradeCampaigns[trade].label.toLowerCase()} <ArrowRight size={16} aria-hidden="true" /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#071329] py-12 text-white sm:py-16" aria-labelledby="trades-setup">
          <div className={`grid justify-items-start gap-5 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 ${tradeWidth}`}>
            <div>
              <h2 id="trades-setup" className={tradeHeading}>Need a hand getting set up?</h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-300">Tell us which parts of the back office you want Aion to run. We’ll agree which tools and workflows to connect, what Aion can do automatically and what it will cost before you pay.</p>
            </div>
            <Link href="/waitlist?interest=setup" className={tradePrimaryLink}>
              Talk to us about setup <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
