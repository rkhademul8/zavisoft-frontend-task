const DEFAULT_API_BASE_URL = "https://api.escuelajs.co/api/v1";

export const getApiBaseUrl = () => {
  const configured = process.env.API_BASE_URL?.trim();
  const baseUrl = configured && configured.length > 0 ? configured : DEFAULT_API_BASE_URL;

  return baseUrl.replace(/\/+$/, "");
};

export const buildApiUrl = (path: string, searchParams?: URLSearchParams) => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${getApiBaseUrl()}${normalizedPath}`);

  if (searchParams) {
    url.search = searchParams.toString();
  }

  return url;
};
