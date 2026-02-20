import { Instagram, Twitter, Youtube } from "lucide-react";

export default function PromoFooter() {
  return (
    <footer className="mt-10 overflow-hidden rounded-[16px] bg-[#181818] text-white shadow-[0_24px_60px_rgba(0,0,0,0.26)] animate-fade-up">
      <div className="grid gap-0">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[var(--accent)] px-5 py-6">
          <div>
            <p className="text-3xl font-black uppercase leading-[1.06] tracking-tight">
              Join Our KicksPlus
              <br />
              Club & Get 15% Off
            </p>
            <p className="mt-1 text-xs text-white/80">Sign up for free to join the community.</p>
          </div>

          <form className="flex w-full max-w-[320px] items-center gap-2">
            <input
              type="email"
              placeholder="Email address"
              suppressHydrationWarning
              autoComplete="off"
              className="h-9 flex-1 rounded-md border border-white/30 bg-white/15 px-3 text-xs text-white placeholder:text-white/70 outline-none"
            />
            <button
              type="button"
              className="h-9 rounded-md bg-[#1f1f1f] px-3 text-xs font-bold uppercase tracking-wide"
            >
              Submit
            </button>
          </form>
        </div>

        <div className="grid gap-8 px-5 py-6 sm:grid-cols-4">
          <div>
            <p className="text-sm font-bold text-[#f6a623]">About us</p>
            <p className="mt-2 text-xs text-white/70">
              We are the biggest hyperstore in the universe. We got you all covered with our
              exclusive collections and latest drops.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#f6a623]">Categories</p>
            <ul className="mt-2 space-y-1 text-xs text-white/70">
              <li>Runners</li>
              <li>Sneakers</li>
              <li>Basketball</li>
              <li>Outdoor</li>
              <li>Golf</li>
              <li>Hiking</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold text-[#f6a623]">Company</p>
            <ul className="mt-2 space-y-1 text-xs text-white/70">
              <li>About</li>
              <li>Contact</li>
              <li>Blogs</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold text-[#f6a623]">Follow us</p>
            <ul className="mt-2 flex items-center gap-2 text-white/80">
              <li><Instagram size={14} /></li>
              <li><Youtube size={14} /></li>
              <li><Twitter size={14} /></li>
            </ul>
          </div>
        </div>

        <div className="pointer-events-none select-none border-t border-white/10 px-4 pt-2">
          <p className="brand-mark text-[84px] leading-none text-white sm:text-[172px]">KICKS</p>
          <p className="pb-2 text-center text-[10px] text-white/45">© all rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
