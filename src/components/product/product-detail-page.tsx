"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck, Dot, Heart } from "lucide-react";

import { useGetProductByIdQuery, useGetProductsQuery } from "@/lib/api/store-api";
import { useAppDispatch } from "@/lib/hooks";
import { addToCart } from "@/lib/features/cart-slice";
import { formatPrice, getSafeImageUrl } from "@/lib/utils";
import TopNav from "@/components/shared/top-nav";
import PromoFooter from "@/components/shared/promo-footer";
import ProductCard from "@/components/shared/product-card";
import { EmptyPanel, ErrorPanel, InlineLoading } from "@/components/shared/feedback";

interface ProductDetailPageProps {
  productId: string;
}

const sizes = ["39", "40", "41", "42", "43"];

export default function ProductDetailPage({ productId }: ProductDetailPageProps) {
  const id = Number(productId);
  const dispatch = useAppDispatch();

  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [activeSize, setActiveSize] = useState<string>("42");

  const {
    data: product,
    isLoading,
    isError,
  } = useGetProductByIdQuery(id, { skip: !Number.isFinite(id) });

  const effectiveImage = activeImage ?? getSafeImageUrl(product?.images?.[0]);

  const { data: sameCategoryProducts, isLoading: relatedLoading } = useGetProductsQuery(
    {
      categoryId: product?.category?.id,
      limit: 12,
    },
    {
      skip: !product?.category?.id,
    },
  );

  const relatedProducts = useMemo(
    () =>
      (sameCategoryProducts ?? [])
        .filter((candidate) => candidate.id !== product?.id)
        .slice(0, 4),
    [sameCategoryProducts, product?.id],
  );

  if (!Number.isFinite(id)) {
    return (
      <div className="page-wrap">
        <div className="site-shell">
          <TopNav />
          <div className="mt-5">
            <ErrorPanel message="Invalid product id." />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <div className="site-shell">
        <TopNav />

        <main className="mt-4 space-y-8">
          {isLoading && <InlineLoading className="min-h-[260px]" />}
          {isError && <ErrorPanel message="Could not load product details from the API." />}

          {!isLoading && !isError && !product && (
            <EmptyPanel message="Product not found." />
          )}

          {product && (
            <section className="animate-fade-up rounded-2xl bg-[var(--surface)] p-3 shadow-[0_16px_40px_rgba(0,0,0,0.1)] md:p-4">
              <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
                <div className="rounded-xl bg-white p-2">
                  <div className="overflow-hidden rounded-xl border border-black/10 bg-[#e8e8e8]">
                    <Image
                      src={effectiveImage}
                      alt={product.title}
                      width={920}
                      height={700}
                      className="h-[320px] w-full object-contain p-3 md:h-[380px]"
                      priority
                    />
                  </div>

                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {[effectiveImage, ...product.images.map((img) => getSafeImageUrl(img))]
                      .filter((url, index, arr): url is string => !!url && arr.indexOf(url) === index)
                      .slice(0, 4)
                      .map((image) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() => setActiveImage(image)}
                          className={`overflow-hidden rounded-lg border bg-[#efefef] p-1 ${
                            effectiveImage === image
                              ? "border-[var(--accent)]"
                              : "border-black/10"
                          }`}
                        >
                          <Image
                            src={image}
                            alt={`${product.title} thumbnail`}
                            width={180}
                            height={130}
                            className="h-16 w-full object-contain"
                          />
                        </button>
                      ))}
                  </div>
                </div>

                <div className="rounded-xl bg-[#efefef] p-3 md:p-4">
                  <p className="inline-flex rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    New release
                  </p>

                  <h1 className="mt-2 text-3xl font-black uppercase leading-[1.04] text-[#1e1e1e]">
                    {product.title}
                  </h1>

                  <p className="mt-2 text-2xl font-black text-[#1e1e1e]">{formatPrice(product.price)}</p>

                  <div className="mt-2 flex items-center gap-2 text-xs text-[#595959]">
                    <CircleCheck size={14} className="text-green-600" />
                    In stock
                    <Dot />
                    {product.category.name}
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#555]">Color</p>
                      <button className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6a6a6a]">
                        Size Chart
                      </button>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <span className="h-6 w-6 rounded-full border border-black/20 bg-black" />
                      <span className="h-6 w-6 rounded-full border border-black/20 bg-[#4065ea]" />
                      <span className="h-6 w-6 rounded-full border border-black/20 bg-[#d7d7d7]" />
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#555]">Size</p>
                    <div className="mt-2 grid grid-cols-5 gap-2">
                      {sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setActiveSize(size)}
                          className={`rounded-md border px-2 py-2 text-xs font-bold transition ${
                            size === activeSize
                              ? "border-[#1f1f1f] bg-[#1f1f1f] text-white"
                              : "border-black/15 bg-white text-[#222] hover:border-black/35"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <button
                      onClick={() => dispatch(addToCart(product.id))}
                      className="w-full rounded-md bg-[#1f1f1f] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white"
                    >
                      Add to cart
                    </button>
                    <Link
                      href="/cart"
                      className="block w-full rounded-md bg-[var(--accent)] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-white"
                    >
                      Buy it now
                    </Link>
                  </div>

                  <div className="mt-4 rounded-lg border border-black/10 bg-white p-3 text-xs text-[#666]">
                    <p className="font-bold uppercase tracking-wide text-[#1f1f1f]">About the product</p>
                    <p className="mt-2 line-clamp-4">{product.description}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-4 text-[11px]">
                      <li>Pay over time in interest-free installments with Klarna or Afterpay.</li>
                      <li>All shoes, clothing and marked accessories are final sale.</li>
                    </ul>
                  </div>

                  <button className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#444] hover:text-black">
                    <Heart size={14} /> Save to wishlist
                  </button>
                </div>
              </div>
            </section>
          )}

          <section className="animate-fade-up [animation-delay:120ms]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="section-title">You may also like</h2>
              <div className="flex items-center gap-2">
                <button className="rounded bg-black/15 px-1.5 py-1 text-[10px]">◀</button>
                <button className="rounded bg-black/80 px-1.5 py-1 text-[10px] text-white">▶</button>
              </div>
            </div>

            {relatedLoading && <InlineLoading />}
            {!relatedLoading && !relatedProducts.length && (
              <EmptyPanel message="No related products found." />
            )}

            {!!relatedProducts.length && (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {relatedProducts.map((related) => (
                  <ProductCard key={related.id} product={related} />
                ))}
              </div>
            )}
          </section>
        </main>

        <PromoFooter />
      </div>
    </div>
  );
}
