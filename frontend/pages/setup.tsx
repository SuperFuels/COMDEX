import Head from "next/head";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const steps = [
  {
    title: "Confirm the scope and fee",
    copy: "Tell us your team size and what you want to get working. We confirm what the fixed starting fee covers before you pay.",
  },
  {
    title: "Discovery call and questionnaire",
    copy: "After payment, we book a discovery call and send one standard questionnaire covering your business details, team, tools and priorities.",
  },
  {
    title: "Set up, test and hand over",
    copy: "We configure your workspace, test the connections we agreed, and show your team how to use Tessaris and change its rules.",
  },
];

const essentials = [
  "Set up your business profile and workspace.",
  "Connect a supported business email account and agree how Tessaris can use it.",
  "Configure an AI model through a cloud provider or on a compatible device using your SD-card model library.",
  "Connect the supported tools agreed in your scope, such as a calendar or CRM.",
];

const linkStyle = "inline-flex items-center justify-center gap-2 rounded-full !border-0 !bg-[#612574] !px-6 !py-3 font-extrabold !text-white hover:!bg-[#491956] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

export default function SetupPage() {
  return (
    <>
      <Head>
        <title>Tessaris Setup — Get your business set up by our team</title>
        <meta name="description" content="Get hands-on Tessaris setup for your business. Start with a fixed-fee workspace setup and add workflows or integrations as needed." />
      </Head>

      <div className="bg-white text-[#071329]">
        <section className="border-b border-[#ead7ef] bg-[#f8effb] px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-bold text-[#673473]">Tessaris Setup</p>
            <h1 className="mt-3 max-w-3xl text-balance text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              Get Tessaris set up for your business.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#563360]">
              A Tessaris specialist sets up your workspace, connects your tools and agrees how Aion should work in your business. You pay a fixed starting fee for the agreed setup, separate from your Tessaris subscription.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/waitlist?interest=setup" className={linkStyle}>
                Request setup <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/pricing" className="!border-0 !bg-transparent !px-0 font-bold !text-[#612574] underline">Compare Tessaris plans</Link>
            </div>
            <p className="mt-3 text-sm text-[#563360]">Requesting setup is free. We confirm pricing and availability before you pay.</p>
          </div>
        </section>

        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-2">
          <section aria-labelledby="setup-includes">
            <h2 id="setup-includes" className="text-2xl font-black tracking-tight">What the starting package can cover</h2>
            <ul className="mt-5 grid gap-4">
              {essentials.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-6 text-slate-700">
                  <Check size={18} className="mt-1 shrink-0 text-[#673473]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="setup-process">
            <h2 id="setup-process" className="text-2xl font-black tracking-tight">How it works</h2>
            <ol className="mt-5 list-decimal space-y-4 pl-5 marker:font-bold marker:text-[#673473]">
              {steps.map(({ title, copy }) => (
                <li key={title} className="pl-2">
                  <h3 className="font-extrabold">{title}</h3>
                  <p className="mt-1 leading-6 text-slate-700">{copy}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-[#ead7ef] bg-[#fbf7fd] p-6 md:col-span-2 sm:p-8" aria-labelledby="setup-extras">
            <h2 id="setup-extras" className="text-2xl font-black tracking-tight">When you want Aion to run the back office</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-700">
              With a full implementation, Aion can respond to enquiries as they arrive, book visits, follow up quotes and send invoices when jobs are complete. We scope and quote the workflows and connections you need. You decide which actions run automatically and which come back to you.
            </p>
            <p className="mt-3 max-w-3xl leading-7 text-slate-700">
              A sole trader connecting email and chasing quotes needs a different setup from a 50-person team with multiple departments and approval rules.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
