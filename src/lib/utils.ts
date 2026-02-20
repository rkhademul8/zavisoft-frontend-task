export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export const getSafeImageUrl = (image: string | undefined) => {
  if (!image) return "/assets/design/hero-main.jpg";

  const cleaned = image.replace(/[\[\]"]+/g, "").trim();
  if (!cleaned) return "/assets/design/hero-main.jpg";

  return cleaned;
};
