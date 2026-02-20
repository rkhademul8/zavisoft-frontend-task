import clsx from "clsx";

export function InlineLoading({ className }: { className?: string }) {
  return (
    <div className={clsx("rounded-2xl bg-white/80 p-6 shadow-[0_8px_22px_rgba(0,0,0,0.06)]", className)}>
      <div className="skeleton h-5 w-40" />
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-black/10 bg-white p-2">
            <div className="skeleton h-28 rounded-lg" />
            <div className="mt-2 skeleton h-4 w-2/3" />
            <div className="mt-2 skeleton h-3 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorPanel({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-red-300 bg-red-50 p-5 text-sm text-red-700">
      <p className="font-semibold">Something went wrong</p>
      <p className="mt-1">{message}</p>
    </div>
  );
}

export function EmptyPanel({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-8 text-center text-sm text-[#666]">
      {message}
    </div>
  );
}
