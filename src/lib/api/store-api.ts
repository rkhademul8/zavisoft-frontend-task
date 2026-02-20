import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type { Category, Product } from "./types";

interface ProductQueryParams {
  offset?: number;
  limit?: number;
  categoryId?: number;
}

interface CategoryQueryParams {
  offset?: number;
  limit?: number;
}

export const storeApi = createApi({
  reducerPath: "storeApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/store" }),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], ProductQueryParams | void>({
      query: (params) => {
        const search = new URLSearchParams();

        if (params?.offset !== undefined) search.set("offset", String(params.offset));
        if (params?.limit !== undefined) search.set("limit", String(params.limit));
        if (params?.categoryId !== undefined) {
          search.set("categoryId", String(params.categoryId));
        }

        return `/products${search.size ? `?${search.toString()}` : ""}`;
      },
    }),
    getProductById: builder.query<Product, number>({
      query: (id) => `/products/${id}`,
    }),
    getCategories: builder.query<Category[], CategoryQueryParams | void>({
      query: (params) => {
        const search = new URLSearchParams();

        if (params?.offset !== undefined) search.set("offset", String(params.offset));
        if (params?.limit !== undefined) search.set("limit", String(params.limit));

        return `/categories${search.size ? `?${search.toString()}` : ""}`;
      },
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
} = storeApi;
