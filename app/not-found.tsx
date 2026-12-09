"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Store } from "lucide-react";
import NotFoundIllustration from "@/components/not-found-illustration";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-linear-to-b from-[#faf6f2] via-white to-[#f4f7f2] font-inter text-grey-900 antialiased selection:bg-vgbrown-100 selection:text-vgbrown-800">
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 flex flex-col items-center justify-center text-center">
        <div className="w-full max-w-lg mb-6 sm:mb-8 transition-transform duration-300 hover:scale-[1.01]">
          <NotFoundIllustration className="w-full h-auto drop-shadow-sm" />
        </div>

        <h1 className="font-bricolage-grotesque text-3xl sm:text-4xl font-semibold text-darkbrown tracking-tight leading-tight max-w-3xl mb-3.5">
          We couldn’t track down that page
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-md mb-12 sm:mb-16">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 min-w-32.5 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[48px] text-sm font-medium text-gray-800 bg-white border border-grey-200 hover:bg-grey-50 hover:border-grey-300 active:scale-[0.98] transition shadow-2xs cursor-pointer"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>

          <Link
            href="https://trade.vicago.org"
            className="flex-1 min-w-[170px] w-fit whitespace-nowrap inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[48px] text-sm font-medium text-white bg-vgbrown hover:bg-vgbrown-800 active:scale-[0.98] transition shadow-sm"
          >
            Explore Markeplace
            <ArrowRight size={16} />
          </Link>
        </div>
      </main>

      {/* ── Footer ── */}
      {/* <footer className="w-full border-t border-grey-200/60 bg-white/50 py-5 text-center text-xs text-grey-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Vicago.</p>
          
        </div>
      </footer> */}
    </div>
  );
}
