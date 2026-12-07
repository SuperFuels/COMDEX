import type { ReactNode } from "react";
import Image from "next/image";

export const tradeWidth = "mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-12";
export const tradeHeading = "text-balance text-3xl font-black leading-[1.06] tracking-[-.04em] sm:text-5xl";
export const tradeEyebrow = "text-xs font-black uppercase tracking-[.16em] text-[#1748e5]";
export const tradePrimaryLink = "inline-flex min-h-14 items-center justify-center gap-3 !rounded-full !border-0 !bg-[#1748e5] !px-7 !py-3 text-base font-extrabold !text-white shadow-[0_16px_38px_rgba(23,72,229,.22)] hover:!bg-[#1039bc]";
export const tradeTextLink = "inline-flex min-h-11 items-center gap-2 !border-0 !bg-transparent !p-0 font-bold !text-[#1748e5] underline hover:!text-[#1039bc]";

type TradeHeroProps = {
  audience: string;
  headline: string;
  emphasis: string;
  summary: string;
  photo: string;
  photoAlt: string;
  breadcrumb?: ReactNode;
  children: ReactNode;
};

export function TradeHero({ audience, headline, emphasis, summary, photo, photoAlt, breadcrumb, children }: TradeHeroProps) {
  return (
    <section className="isolate border-b border-slate-200 bg-[#f7faff] bg-[radial-gradient(ellipse_at_top_right,rgba(23,72,229,.08),transparent_55%)]">
      <div className={tradeWidth}>
        {breadcrumb}
        <div className="grid items-center gap-8 pb-12 pt-9 sm:gap-12 sm:pb-16 sm:pt-12 lg:grid-cols-[1.12fr_1fr] lg:gap-14 lg:pb-20 xl:gap-20">
          <div className="min-w-0">
            <p className={tradeEyebrow}>{audience}</p>
            <h1 className="mt-4 text-balance text-4xl font-black leading-[1.02] tracking-[-.05em] sm:text-6xl xl:text-[4.125rem]">
              {headline} <span className="block text-balance text-[#1748e5]">{emphasis}</span>
            </h1>
            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-lg">{summary}</p>
            {children}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] border border-blue-100 bg-blue-50 shadow-[0_24px_70px_rgba(7,19,41,.14)]">
            <Image src={photo} alt={photoAlt} fill priority sizes="(min-width: 1480px) 620px, (min-width: 1024px) 44vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
