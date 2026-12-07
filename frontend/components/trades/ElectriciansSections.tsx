import { CalendarDays, CirclePoundSterling, Megaphone, MessageSquare, Scale, Users } from "lucide-react";
import { tradeEyebrow, tradeHeading, tradeWidth } from "./TradeLanding";

const jobSteps = [
  {
    event: "An enquiry arrives while you’re on site",
    owner: "Carry on with the job you’re doing.",
    si: "Sales replies through your connected website or inbox, gathers the details and books a quote visit in your diary.",
  },
  {
    event: "You price the rewire",
    owner: "Visit the property and set the price.",
    si: "Si sends your quote, follows up if it goes quiet and works with the customer to book the job when they accept.",
  },
  {
    event: "You finish the job",
    owner: "Tell Si it’s done and confirm the price of the two extra sockets the customer agreed to.",
    si: "Finance includes the extras on the invoice and sends it with a payment link when payments are connected.",
  },
  {
    event: "Payment is due",
    owner: "Step in if there’s a dispute or a decision to make.",
    si: "Finance sends reminders for overdue invoices and matches the payment against the invoice when your accounts are connected.",
  },
];

const departments = [
  {
    name: "Sales and scheduling",
    icon: CalendarDays,
    work: "Responds to new enquiries as they come in, gathers job details, follows up quotes and books surveys and jobs into your diary.",
  },
  {
    name: "Marketing",
    icon: Megaphone,
    work: "Creates social posts and advertising, runs agreed email campaigns and tracks which campaigns bring in enquiries.",
  },
  {
    name: "Finance",
    icon: CirclePoundSterling,
    work: "Updates and sends invoices, follows up overdue payments and reconciles transactions through supported accounting and bank connections.",
  },
  {
    name: "People and HR",
    icon: Users,
    work: "Handles routine holiday requests, chases timesheets, prepares contracts from approved templates and coordinates onboarding.",
  },
  {
    name: "Customer service",
    icon: MessageSquare,
    work: "Monitors connected email and website chat, answers routine questions, sends job updates and escalates complaints that need you.",
  },
  {
    name: "Legal support",
    icon: Scale,
    work: "Flags incoming issues, gathers the relevant messages and documents, and prepares a summary for you or your solicitor.",
  },
];

export function ElectriciansSections() {
  return (
    <>
      <section className="bg-[#071329] py-8 text-white sm:py-10" aria-label="Benefits of Si">
        <ul className={`grid list-none gap-6 md:grid-cols-3 md:divide-x md:divide-white/15 ${tradeWidth}`}>
          <li className="md:pr-6">
            <h2 className="text-xl font-extrabold">Less admin after hours</h2>
            <p className="mt-1 leading-7 text-slate-300">Quotes, bookings and invoices keep moving while you’re on the tools.</p>
          </li>
          <li className="md:px-7">
            <h2 className="text-xl font-extrabold">Less pressure to hire office staff</h2>
            <p className="mt-1 leading-7 text-slate-300">Hand routine work to Si as your workload grows.</p>
          </li>
          <li className="md:pl-7">
            <h2 className="text-xl font-extrabold">Your back office works 24/7</h2>
            <p className="mt-1 leading-7 text-slate-300">Evening enquiries can get a reply while you’re off the clock.</p>
          </li>
        </ul>
      </section>

      <section id="electrical-job" className="scroll-mt-5 py-12 sm:py-20" aria-labelledby="electrical-job-title">
        <div className={`grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 ${tradeWidth}`}>
          <div>
            <p className={tradeEyebrow}>Example job</p>
            <h2 id="electrical-job-title" className={`mt-3 ${tradeHeading}`}>From rewire enquiry to paid invoice</h2>
            <p className="mt-5 max-w-prose text-lg leading-8 text-slate-600">A homeowner gets in touch while you’re working. Here’s what can happen next once Si is connected to your tools and working within your rules.</p>
          </div>
          <ol role="list" className="divide-y divide-slate-200 border-y border-slate-200">
            {jobSteps.map(({ event, owner, si }) => (
              <li key={event} className="py-5">
                <h3 className="text-xl font-extrabold">{event}</h3>
                <dl className="mt-3 grid gap-3 sm:grid-cols-[.8fr_1.2fr] sm:gap-6">
                  <div>
                    <dt className="text-sm font-extrabold">You</dt>
                    <dd className="mt-1 leading-7 text-slate-600">{owner}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-extrabold text-[#1748e5]">Si</dt>
                    <dd className="mt-1 leading-7 text-slate-600">{si}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#f7f9fc] py-12 sm:py-20" aria-labelledby="electricians-team">
        <div className={tradeWidth}>
          <h2 id="electricians-team" className={tradeHeading}>What you get with Tessaris Si</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10">
            <article className="rounded-[26px] border border-blue-100 bg-white p-6 sm:p-9">
              <h3 className="text-2xl font-black tracking-tight">Your AI board of advisers</h3>
              <p className="mt-3 leading-7 text-slate-600">Your board uses what it knows about your business to review performance, finances, people, marketing and sales. Use it to work through a problem today or plan where you want the business to go. Ask whether rewires are making enough margin, which jobs to target next or how to price a new service.</p>
              <p className="mt-3 leading-7 text-slate-600">You can switch AI models or add more to the board as your needs change.</p>
            </article>
            <article className="rounded-[26px] bg-[#071329] p-6 text-white sm:p-9">
              <h3 className="text-2xl font-black tracking-tight">One AI to run operations</h3>
              <p className="mt-3 leading-7 text-slate-300">Talk to Si as you would to an operations manager. It coordinates the specialists, passes work between them and keeps you updated. Ask for the state of your diary, quotes or cash whenever you need it.</p>
              <p className="mt-3 leading-7 text-slate-300">Speak naturally in the Tessaris app, or message Si on WhatsApp when that channel is set up. You decide what it can do on its own and when it needs your sign-off.</p>
            </article>
          </div>

          <h3 className="mt-12 text-2xl font-black tracking-tight">The specialists doing the work</h3>
          <div className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map(({ name, icon: Icon, work }) => (
              <article key={name} className="border-t border-slate-200 pt-5">
                <div className="flex items-center gap-3">
                  <Icon size={22} className="shrink-0 text-[#1748e5]" aria-hidden="true" />
                  <h4 className="text-lg font-extrabold">{name}</h4>
                </div>
                <p className="mt-2 leading-7 text-slate-600">{work}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
