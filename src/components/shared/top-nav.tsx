"use client";

import Link from "next/link";
import { ChevronDown, Menu, Search, ShoppingBag, UserRound } from "lucide-react";

import { useAppSelector } from "@/lib/hooks";
import { selectCartCount } from "@/lib/features/cart-slice";

const iconButtonClass =
  "inline-flex h-8 w-8 items-center justify-center rounded-full text-[#202020] transition duration-200 hover:bg-black/5";

export default function TopNav() {
  const cartCount = useAppSelector(selectCartCount);

  return (
    <header className="sticky top-3 z-30 animate-pop-in">
      <div className="relative mx-auto flex max-w-[1140px] items-center justify-between gap-2 rounded-2xl border border-black/10 bg-white px-3 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-3">
          <button className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-[#222] md:hidden" aria-label="Open menu">
            <Menu size={15} />
          </button>

          <nav className="hidden items-center gap-5 text-[13px] font-semibold text-[#1f1f1f] md:flex">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
              New Drops <span className="text-[11px]">🔥</span>
            </Link>
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
              Men <ChevronDown size={12} />
            </Link>
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
              Women <ChevronDown size={12} />
            </Link>
          </nav>
        </div>

        <Link href="/" className="brand-mark absolute left-1/2 -translate-x-1/2 text-4xl text-[#1f1f1f]">
          KICKS
        </Link>

        <div className="flex items-center gap-1">
          <button className={iconButtonClass} aria-label="Search">
            <Search size={16} />
          </button>
          <button className={iconButtonClass} aria-label="Profile">
            <UserRound size={16} />
          </button>
          <Link href="/cart" className={`${iconButtonClass} relative`} aria-label="Cart">
            <ShoppingBag size={16} />
            <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#f8ab1f] px-1 text-[10px] font-bold text-[#111]">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
