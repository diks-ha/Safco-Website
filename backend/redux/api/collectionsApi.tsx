import { CollectionInterface } from "@/helper/interface";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { toast } from "react-toastify";

export const collectionsApi = createApi({
  reducerPath: "collectionsApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
  }),
  tagTypes: ["Collections"],
  endpoints: (builder) => ({
    getCollections: builder.query<Array<CollectionInterface>, void>({
      query: () => "/collections",
      providesTags: ["Collections"],
    }),
    postCollections: builder.mutation<CollectionInterface, CollectionInterface>({
      query: (data) => ({
        url: "/collections",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Collections"],
      async onQueryStarted(arg, { queryFulfilled }) {

        const toastId = toast.loading("Creating collection...");

        try {
          await queryFulfilled;
          
          toast.update(toastId, {
            render: "Collection created successfully!",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
        } catch (error: any) {
          
          toast.update(toastId, {
            render: error?.error?.data?.message || "Failed to create collection!",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
        }
      },
    }),
    patchCollections: builder.mutation<CollectionInterface, Partial<CollectionInterface>>(
      {
        query: (data) => ({
          url: "/collections",
          method: "PATCH",
          body: data,
        }),
        invalidatesTags: ["Collections"],
          async onQueryStarted(arg, { queryFulfilled }) {

        const toastId = toast.loading("Updating collection...");

        try {
          await queryFulfilled;
          
          toast.update(toastId, {
            render: "Collection updated successfully!",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
        } catch (error: any) {
          
          toast.update(toastId, {
            render: error?.error?.data?.message || "Failed to update collection!",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
        }
      },
      },
    ),
    deleteCollections: builder.mutation<CollectionInterface, CollectionInterface["_id"]>(
      {
        query: (id) => ({
          url: `/collections?id=${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Collections"],
          async onQueryStarted(arg, { queryFulfilled }) {

        const toastId = toast.loading("Deleting collection...");

        try {
          await queryFulfilled;
          
          toast.update(toastId, {
            render: "Collection deleted successfully!",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
        } catch (error: any) {
          
          toast.update(toastId, {
            render: error?.error?.data?.message || "Failed to delete collection!",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
        }
      },
      },
    ),
  }),
});

export const {
  useGetCollectionsQuery,
  usePostCollectionsMutation,
  usePatchCollectionsMutation,
  useDeleteCollectionsMutation
} = collectionsApi;
