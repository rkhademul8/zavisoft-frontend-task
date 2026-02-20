import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/lib/api/types";
import { formatPrice, getSafeImageUrl } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const imageSrc = getSafeImageUrl(product.images[0]);

  return (
    <article className="group rounded-2xl border border-white/70 bg-[#ebebed] p-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(0,0,0,0.1)]">
      <div className="relative overflow-hidden rounded-xl border border-white/90 bg-[#e6e7ea]">
        <Image
          src={imageSrc}
          alt={product.title}
          width={520}
          height={360}
          className="h-44 w-full object-contain p-2 transition duration-500 group-hover:scale-105 md:h-52"
          priority={priority}
        />
        <span className="absolute left-2 top-2 rounded-tr-lg rounded-bl-lg rounded-tl-md rounded-br-md bg-[var(--accent)] px-2 py-1 text-[10px] font-bold leading-none text-white">
          New
        </span>
      </div>

      <h3 className="mt-3 line-clamp-2 min-h-12 px-1 text-[18px] font-black uppercase leading-[1.08] tracking-tight text-[#252525]">
        {product.title}
      </h3>

      <div className="mt-2 flex items-center justify-between rounded-md bg-[#1f1f1f] px-3 py-2 text-xs font-bold text-white">
        <Link
          href={`/product/${product.id}`}
          className="uppercase tracking-wide transition hover:text-white/80"
        >
          View Product
        </Link>
        <span className="text-[#f8ab1f]">{formatPrice(product.price)}</span>
      </div>
    </article>
  );
}
