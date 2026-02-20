"use client";

import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, Rows4 } from "lucide-react";

import { useGetCategoriesQuery, useGetProductsQuery } from "@/lib/api/store-api";
import { formatPrice, getSafeImageUrl } from "@/lib/utils";
import TopNav from "@/components/shared/top-nav";
import PromoFooter from "@/components/shared/promo-footer";
import ProductCard from "@/components/shared/product-card";
import { EmptyPanel, ErrorPanel, InlineLoading } from "@/components/shared/feedback";

const reviews = [
  {
    id: 1,
    name: "Sophia M",
    quote: "Great quality and very comfortable all day.",
    image: "/assets/design/review-1.jpg",
  },
  {
    id: 2,
    name: "Carlos R",
    quote: "Exactly like the photos. Quick delivery.",
    image: "/assets/design/review-2.jpg",
  },
  {
    id: 3,
    name: "Priya K",
    quote: "Loved the style and fit. Will buy again.",
    image: "/assets/design/review-3.jpg",
  },
];

export default function HomePage() {
  const {
    data: products,
    isLoading: productsLoading,
    isError: productsError,
  } = useGetProductsQuery({ offset: 0, limit: 20 });

  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useGetCategoriesQuery({ offset: 0, limit: 8 });

  const heroProduct = products?.[0];
  const newDrops = products?.slice(0, 4) ?? [];
  const featuredCategories = (categories ?? []).slice(0, 2);

  return (
    <div className="page-wrap">
      <div className="site-shell">
        <TopNav />

        <main className="mt-4 space-y-10">
          <section className="animate-fade-up border border-[#e7b836] p-2 sm:p-4">
            <h1 className="headline-wrap text-[78px] leading-[0.86] sm:text-[120px] lg:text-[176px]">
              <span className="headline-ink">DO IT </span>
              <span className="headline-accent">RIGHT</span>
            </h1>

            <div className="mt-4 grid gap-3 rounded-[36px] bg-[#d7d7d7] p-3 md:grid-cols-[1fr_126px]">
              <div className="relative overflow-hidden rounded-[28px]">
                <Image
                  src="/assets/design/hero-main.jpg"
                  alt="Nike Air Max"
                  width={1080}
                  height={620}
                  className="h-[260px] w-full object-cover transition duration-700 hover:scale-[1.02] md:h-[560px]"
                  priority
                />
                <div className="hero-overlay absolute inset-0" />

                <span className="absolute left-3 top-14 -rotate-90 rounded-md bg-[#1f1f1f] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#70f0c6]">
                  Manufacturer of the year
                </span>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-4xl font-black uppercase leading-none sm:text-7xl">NIKE AIR MAX</p>
                  <p className="mt-1 max-w-[420px] text-sm sm:text-[34px]">
                    Nike introducing the new air max for everyone&apos;s comfort
                  </p>
                  <Link
                    href={heroProduct ? `/product/${heroProduct.id}` : "#"}
                    className="mt-3 inline-flex rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-bold uppercase tracking-wide"
                  >
                    Shop now
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
                <Image
                  src="/assets/design/hero-thumb-1.jpg"
                  alt="Nike detail 1"
                  width={220}
                  height={200}
                  className="h-full min-h-20 w-full rounded-2xl border border-white/40 object-cover"
                />
                <Image
                  src="/assets/design/hero-thumb-2.jpg"
                  alt="Nike detail 2"
                  width={220}
                  height={200}
                  className="h-full min-h-20 w-full rounded-2xl border border-white/40 object-cover"
                />
              </div>
            </div>
          </section>

          <section className="animate-fade-up [animation-delay:100ms]">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="section-title">DON&apos;T MISS OUT NEW DROPS</h2>
              <button className="rounded-lg bg-[var(--accent)] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white">
                Shop New Drops
              </button>
            </div>

            {productsLoading && <InlineLoading />}
            {productsError && <ErrorPanel message="Could not load products from the API." />}
            {!productsLoading && !productsError && !newDrops.length && (
              <EmptyPanel message="No products found at the moment." />
            )}

            {!!newDrops.length && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {newDrops.map((product, index) => (
                  <ProductCard key={product.id} product={product} priority={index < 2} />
                ))}
              </div>
            )}
          </section>

          <section className="animate-fade-up [animation-delay:140ms]">
            <div className="mb-0 flex items-center justify-between rounded-t-md bg-[#1f1f1f] px-4 py-3 text-white">
              <h2 className="section-title !text-white">CATEGORIES</h2>
              <div className="flex items-center gap-2">
                <button className="rounded bg-white/10 p-1.5 text-white/80"><Rows4 size={13} /></button>
                <button className="rounded bg-white/10 p-1.5 text-white/80"><LayoutGrid size={13} /></button>
              </div>
            </div>

            {categoriesLoading && <InlineLoading className="rounded-t-none" />}
            {categoriesError && <ErrorPanel message="Could not load categories from the API." />}
            {!categoriesLoading && !categoriesError && !featuredCategories.length && (
              <EmptyPanel message="No categories available." />
            )}

            {!!featuredCategories.length && (
              <div className="grid gap-4 rounded-b-md bg-[var(--surface)] p-4 md:grid-cols-2">
                {featuredCategories.map((category) => (
                  <article
                    key={category.id}
                    className="group relative overflow-hidden rounded-xl border border-black/10 bg-white"
                  >
                    <Image
                      src={getSafeImageUrl(category.image)}
                      alt={category.name}
                      width={640}
                      height={320}
                      className="h-[220px] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 to-transparent p-4 text-white">
                      <div>
                        <p className="text-lg font-black uppercase tracking-wide">{category.name}</p>
                        <p className="text-xs text-white/80">{12 + (category.id % 17)} pairs</p>
                      </div>
                      <span className="rounded bg-white/20 px-2 py-1 text-xs">{formatPrice(89)}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="animate-fade-up [animation-delay:200ms]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="section-title">REVIEWS</h2>
              <button className="rounded bg-[var(--accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                See all
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_6px_14px_rgba(0,0,0,0.08)]"
                >
                  <div className="flex items-start justify-between p-3">
                    <div>
                      <p className="text-xs font-bold text-[#1f1f1f]">{review.name}</p>
                      <p className="mt-0.5 text-[11px] text-[#777]">{review.quote}</p>
                      <p className="mt-1 text-[11px] text-[#f8ab1f]">★★★★★</p>
                    </div>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#dfdfdf] text-[10px] font-bold text-[#444]">
                      {review.name[0]}
                    </span>
                  </div>

                  <Image
                    src={review.image}
                    alt={`${review.name} review image`}
                    width={720}
                    height={420}
                    className="h-44 w-full object-cover"
                  />
                </article>
              ))}
            </div>
          </section>
        </main>

        <PromoFooter />
      </div>
    </div>
  );
}
