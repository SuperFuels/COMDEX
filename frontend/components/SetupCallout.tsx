import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SetupCallout() {
  return (
    <section className="rounded-2xl border border-[#d9afe6] bg-[#f8effb] px-6 py-6 text-[#351841] sm:px-8" aria-label="Tessaris Setup">
      <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold text-[#673473]">Optional one-off service</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight">Want us to set up Tessaris for you?</h2>
          <p className="mt-2 max-w-2xl leading-6 text-[#563360]">
            Pay a fixed starting fee and a Tessaris specialist will set up your business workspace and connect the essentials.
          </p>
        </div>
        <Link href="/setup" className="inline-flex shrink-0 items-center gap-2 rounded-full !border-0 !bg-[#612574] !px-5 !py-3 font-bold !text-white hover:!bg-[#491956] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
          Explore Tessaris Setup <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
