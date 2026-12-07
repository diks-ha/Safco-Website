import { QueryInterface } from "@/helper/interface";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const queriesApi = createApi({
  reducerPath: "queriesApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
  }),
  tagTypes: ["Queries"],
  endpoints: (builder) => ({
    getQueries: builder.query<Array<QueryInterface>, void>({
      query: () => "/queries",
      providesTags: ["Queries"],
    }),
    patchQueries: builder.mutation<QueryInterface, Partial<QueryInterface>>({
      query: (data) => ({
        url: "/queries",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Queries"],
    }),
  }),
});

export const { useGetQueriesQuery, usePatchQueriesMutation } = queriesApi;
