import { BlogInterface, CollectionInterface } from "@/helper/interface";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { toast } from "react-toastify";

export const blogsApi = createApi({
  reducerPath: "blogsApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
  }),
  tagTypes: ["Blogs"],
  endpoints: (builder) => ({
    getBlogs: builder.query<Array<BlogInterface>, void>({
      query: () => "/blogs",
      providesTags: ["Blogs"],
    }),
    postBlog: builder.mutation<BlogInterface, BlogInterface>({
      query: (data) => ({
        url: "/blogs",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Blogs"],
      async onQueryStarted(arg, { queryFulfilled }) {

        const toastId = toast.loading("Creating Blog...");

        try {
          await queryFulfilled;
          
          toast.update(toastId, {
            render: "Blog created successfully!",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
        } catch (error: any) {
          
          toast.update(toastId, {
            render: error?.error?.data?.message || "Failed to create blog!",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
        }
      },
    }),
    patchBlog: builder.mutation<BlogInterface, Partial<BlogInterface>>(
      {
        query: (data) => ({
          url: "/blogs",
          method: "PATCH",
          body: data,
        }),
        invalidatesTags: ["Blogs"],
          async onQueryStarted(arg, { queryFulfilled }) {

        const toastId = toast.loading("Updating Blog...");

        try {
          await queryFulfilled;
          
          toast.update(toastId, {
            render: "Blog updated successfully!",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
        } catch (error: any) {
          
          toast.update(toastId, {
            render: error?.error?.data?.message || "Failed to update Blog!",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
        }
      },
      },
    ),
    deleteBlog: builder.mutation<CollectionInterface, CollectionInterface["_id"]>(
      {
        query: (id) => ({
          url: `/blogs?id=${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Blogs"],
          async onQueryStarted(arg, { queryFulfilled }) {

        const toastId = toast.loading("Deleting blog...");

        try {
          await queryFulfilled;
          
          toast.update(toastId, {
            render: "Blog deleted successfully!",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
        } catch (error: any) {
          
          toast.update(toastId, {
            render: error?.error?.data?.message || "Failed to delete blog!",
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
  useGetBlogsQuery,
  usePostBlogMutation,
  usePatchBlogMutation,
  useDeleteBlogMutation
} = blogsApi;
