"use client";

import Image from "next/image";
import Link from "next/link";

import TopNav from "@/components/shared/top-nav";
import PromoFooter from "@/components/shared/promo-footer";
import ProductCard from "@/components/shared/product-card";
import { EmptyPanel, ErrorPanel, InlineLoading } from "@/components/shared/feedback";
import { useGetProductsQuery } from "@/lib/api/store-api";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  selectCartEntries,
} from "@/lib/features/cart-slice";
import { formatPrice, getSafeImageUrl } from "@/lib/utils";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const cartEntries = useAppSelector(selectCartEntries);

  const {
    data: products,
    isLoading,
    isError,
  } = useGetProductsQuery({ offset: 0, limit: 60 });

  const cartItems = cartEntries
    .map((entry) => {
      const product = products?.find((item) => item.id === entry.productId);
      if (!product) return null;
      return {
        product,
        quantity: entry.quantity,
        lineTotal: product.price * entry.quantity,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const delivery = cartItems.length ? 9.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + delivery + tax;

  const recommendations = (products ?? [])
    .filter((product) => !cartEntries.some((entry) => entry.productId === product.id))
    .slice(0, 4);

  return (
    <div className="page-wrap">
      <div className="site-shell">
        <TopNav />

        <main className="mt-4 space-y-8">
          <section className="animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6f6f6f]">
              Saving to celebrate
            </p>
            <h1 className="mt-1 text-3xl font-black text-[#222]">Your Bag</h1>
            <p className="mt-1 text-sm text-[#6f6f6f]">
              Items in your bag are reserved. Check out now to make them yours.
            </p>

            {isLoading && <InlineLoading className="mt-4" />}
            {isError && <ErrorPanel message="Could not load cart products." />}

            {!isLoading && !isError && (
              <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
                <div className="rounded-2xl bg-white p-4 shadow-[0_10px_26px_rgba(0,0,0,0.08)]">
                  {!cartItems.length && (
                    <EmptyPanel message="Your bag is empty. Add products from the listing to continue." />
                  )}

                  {!!cartItems.length && (
                    <div className="space-y-4">
                      {cartItems.map(({ product, quantity, lineTotal }) => (
                        <article
                          key={product.id}
                          className="grid items-center gap-3 rounded-xl border border-black/10 bg-[#f4f4f4] p-3 sm:grid-cols-[120px_1fr_auto]"
                        >
                          <Image
                            src={getSafeImageUrl(product.images[0])}
                            alt={product.title}
                            width={240}
                            height={180}
                            className="h-24 w-full rounded-lg bg-[#e8e8e8] object-contain p-2"
                          />

                          <div>
                            <p className="text-sm font-black uppercase leading-tight text-[#202020]">
                              {product.title}
                            </p>
                            <p className="mt-1 text-xs text-[#666]">Emerald Blue / University White</p>

                            <div className="mt-2 flex items-center gap-2">
                              <button
                                onClick={() => dispatch(decrementQuantity(product.id))}
                                className="h-7 w-7 rounded border border-black/15 bg-white text-sm font-bold"
                              >
                                -
                              </button>
                              <span className="text-sm font-semibold">{quantity}</span>
                              <button
                                onClick={() => dispatch(incrementQuantity(product.id))}
                                className="h-7 w-7 rounded border border-black/15 bg-white text-sm font-bold"
                              >
                                +
                              </button>
                              <button
                                onClick={() => dispatch(removeFromCart(product.id))}
                                className="ml-2 text-xs font-bold uppercase text-[#666]"
                              >
                                Remove
                              </button>
                            </div>
                          </div>

                          <p className="text-right text-sm font-black text-[var(--accent)]">
                            {formatPrice(lineTotal)}
                          </p>
                        </article>
                      ))}

                      <div className="flex justify-between gap-3">
                        <button
                          onClick={() => dispatch(clearCart())}
                          className="rounded-md border border-black/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#333]"
                        >
                          Clear bag
                        </button>
                        <Link
                          href="/"
                          className="rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-bold uppercase tracking-wide text-white"
                        >
                          Continue shopping
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                <aside className="rounded-2xl bg-white p-4 shadow-[0_10px_26px_rgba(0,0,0,0.08)]">
                  <h2 className="text-xl font-black text-[#222]">Order Summary</h2>

                  <div className="mt-3 space-y-2 text-sm text-[#555]">
                    <div className="flex items-center justify-between">
                      <span>{cartItems.length} item{cartItems.length === 1 ? "" : "s"}</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Delivery</span>
                      <span>{formatPrice(delivery)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Sales Tax</span>
                      <span>{formatPrice(Math.round(tax))}</span>
                    </div>
                  </div>

                  <div className="mt-3 border-t border-black/10 pt-3">
                    <div className="flex items-center justify-between text-base font-black text-[#1f1f1f]">
                      <span>Total</span>
                      <span>{formatPrice(Math.round(total))}</span>
                    </div>
                  </div>

                  <button className="mt-4 w-full rounded bg-[#1f1f1f] py-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
                    Checkout
                  </button>

                  <div className="mt-3">
                    <label htmlFor="promo" className="text-xs font-semibold text-[#555]">
                      Use a promo code
                    </label>
                    <input
                      id="promo"
                      placeholder="PROMO2026"
                      suppressHydrationWarning
                      autoComplete="off"
                      className="mt-1 h-9 w-full rounded border border-black/15 bg-[#fafafa] px-3 text-xs"
                    />
                  </div>
                </aside>
              </div>
            )}
          </section>

          <section className="animate-fade-up [animation-delay:120ms]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="section-title">You may also like</h2>
              <div className="flex items-center gap-2">
                <button className="rounded bg-black/15 px-1.5 py-1 text-[10px]">◀</button>
                <button className="rounded bg-black/80 px-1.5 py-1 text-[10px] text-white">▶</button>
              </div>
            </div>

            {!isLoading && !isError && !recommendations.length && (
              <EmptyPanel message="No recommendations available." />
            )}

            {!!recommendations.length && (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {recommendations.map((item) => (
                  <ProductCard key={item.id} product={item} />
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
