"use client";

import { BlogDetailsModal } from "@/components/BlogDetailsModal";
import { SectionCard } from "@/components/SectionCard";
import {
  useDeleteBlogMutation,
  useGetBlogsQuery,
  usePatchBlogMutation,
  usePostBlogMutation,
} from "@/redux/api/blogsApi";
import { BlogInterface } from "@/helper/interface";
import React, {
  useEffect,
  useMemo,
  useState,
  ChangeEvent,
  FormEvent,
  MouseEvent,
} from "react";
import {
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";
import { CloudinaryUploader } from "@/components/CloudinaryUploader";
import TextEditor from "@/components/TextEditor";
import slugify from "@/helper/slugify";

const emptyBlogForm: BlogInterface = {
  title: "",
  slug: "",
  author: "Safco",
  status: "Draft",
  excerpt: "",
  content: "",
  seoTitle: "",
  seoDescription: "",
  image: "",
};

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedBlog, setSelectedBlog] = useState<BlogInterface | null>(null);

  const { data: blogs, isLoading } = useGetBlogsQuery();
  const [postBlog, {}] = usePostBlogMutation();
  const [patchBlog, {}] = usePatchBlogMutation();
  const [deleteBlog, {}] = useDeleteBlogMutation();

  // Search Filtering with TypeScript
  const filteredBlogs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const safeBlogs = Array.isArray(blogs) ? blogs : [];

    if (!query) return safeBlogs;

    return safeBlogs.filter((blog) => {
      const title = String(blog?.title || "").toLowerCase();
      const author = String(blog?.author || "").toLowerCase();
      const status = String(blog?.status || "").toLowerCase();

      return (
        title.includes(query) ||
        author.includes(query) ||
        status.includes(query)
      );
    });
  }, [blogs, searchTerm]);
  // Blog Edit / Modal State
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isBlogModalOpen, setIsBlogModalOpen] = useState<boolean>(false);
  const [blogForm, setBlogForm] = useState<BlogInterface>(emptyBlogForm);
  const [imageUploading, setImageUploading] = useState(false);

  const onAddBlog = () => {
    setEditingBlogId(null);
    setBlogForm(emptyBlogForm);
    setIsBlogModalOpen(true);
  };

  const closeBlogModal = () => {
    setIsBlogModalOpen(false);
    setEditingBlogId(null);
    setBlogForm(emptyBlogForm);
    setFormErrors({});
  };

  const handleBlogFormChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setBlogForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleBlogSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!blogForm.title?.trim()) {
      setFormErrors({ title: "Title is required." });
      return;
    }

    try {
      if (editingBlogId) {
        try {
          console.log(blogForm);
          await patchBlog({ _id: editingBlogId, ...blogForm });
        } catch (error) {
          console.log(error);
        }
      } else {
        try {
          await postBlog(blogForm).unwrap();
          setBlogForm(emptyBlogForm);
        } catch (error) {
          console.log(error);
        }
      }

      closeBlogModal();
    } catch (error: any) {
      setFormErrors({ submit: error?.message || "Something went wrong" });
    }
  };

  const handleDeleteBlog = async (blogToDelete: BlogInterface) => {
    const blogId = blogToDelete?._id;
    if (!blogId) return;

    const label = blogToDelete?.title || "this blog";
    const isConfirmed = window.confirm(
      `Delete "${label}" permanently from the database?\n\nThis action cannot be undone.`,
    );

    if (!isConfirmed) return;

    try {
      await deleteBlog(blogId);
    } catch (error) {
      console.error("Delete blog failed:", error);
    }
  };

  const onEditBlog = (post: BlogInterface) => {
    setEditingBlogId(post._id || null);
    setBlogForm({
      title: post.title || "",
      slug: post.slug || "",
      author: post.author || "Safco",
      status: post.status || "Draft",
      excerpt: post.excerpt || "",
      content: post.content || "",
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      image: post.image || "",
    });
    setIsBlogModalOpen(true);
  };

  const onToggleLive = async (updatedData: Partial<BlogInterface>) => {
    if (!updatedData._id) return;

    updatedData.status =
      updatedData.status === "Published" ? "Draft" : "Published";

    await patchBlog(updatedData).unwrap();
  };

  const openBlogDetails = (post: BlogInterface) => setSelectedBlog(post);
  const closeBlogDetails = () => setSelectedBlog(null);

  const handleRowClick = (
    event: MouseEvent<HTMLTableRowElement>,
    post: BlogInterface,
  ) => {
    openBlogDetails(post);
  };

  //const getFirstImage = (post: BlogInterface): string => post.image;
  //const getImageSrc = (img?: string): string => img || "/placeholder.png";

  return (
    <div className="page-stack">
      <SectionCard
        action={
          <button className="primary-button" onClick={onAddBlog} type="button">
            <HiOutlinePlus />
            Add Blog
          </button>
        }
        description="Content tab for blog publishing workflows."
        title="Blog management"
      >
        <div className="list-toolbar">
          <input
            aria-label="Search blogs"
            className="list-search-input"
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(event.target.value)
            }
            placeholder="Search by title, author, or status"
            type="text"
            value={searchTerm}
          />
        </div>

        {/* Mobile View */}
        <div className="mobile-blog-list" aria-label="Mobile blogs list">
          {filteredBlogs?.map((post) => (
            <button
              className="mobile-blog-card"
              key={`mobile-${post._id}`}
              onClick={() => openBlogDetails(post)}
              type="button"
            >
              <div className="blog-image-cell">
                {post.image ? (
                  <img src={post.image} alt={post.title} />
                ) : (
                  <div className="product-image-placeholder">BL</div>
                )}
              </div>
              <div className="mobile-blog-card__meta">
                <strong>{post.title}</strong>
                <span>{post.author || "Admin"}</span>
              </div>
            </button>
          ))}
          {filteredBlogs?.length === 0 ? (
            <p className="mobile-blog-empty">
              No blogs found for "{searchTerm}".
            </p>
          ) : null}
        </div>

        {/* Desktop Table View */}
        <div className="table-wrapper blogs-table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Author</th>
                <th>Live</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBlogs?.map((post) => (
                <tr
                  key={post._id}
                  className="clickable-row"
                  onClick={(event) => handleRowClick(event, post)}
                >
                  <td>
                    <div className="blog-image-cell">
                      {post.image ? (
                        <img src={post.image} alt={post.title} />
                      ) : (
                        <div className="product-image-placeholder">BL</div>
                      )}
                    </div>
                  </td>
                  <td>{post.title}</td>
                  <td>{post.author}</td>
                  <td>
                    <label className="table-toggle">
                      <input
                        type="checkbox"
                        checked={post.status === "Published"}
                        onClick={(event) => event.stopPropagation()}
                        onChange={() =>
                          onToggleLive({ _id: post._id, status: post.status })
                        }
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        aria-label={`Edit ${post.title}`}
                        className="icon-button"
                        onClick={(event: MouseEvent<HTMLButtonElement>) => {
                          event.stopPropagation();
                          onEditBlog(post);
                        }}
                        title="Edit"
                        type="button"
                      >
                        <HiOutlinePencilSquare />
                      </button>
                      <button
                        aria-label={`Delete ${post.title}`}
                        className="icon-button danger"
                        onClick={(event: MouseEvent<HTMLButtonElement>) => {
                          event.stopPropagation();
                          handleDeleteBlog(post);
                        }}
                        title="Delete"
                        type="button"
                      >
                        <HiOutlineTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredBlogs?.length === 0 ? (
                <tr>
                  <td colSpan={5}>No blogs found for "{searchTerm}".</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Add And Edit Modals */}
      {isBlogModalOpen && (
        <div className="modal-backdrop" role="presentation">
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <div className="modal-panel__header">
              <div>
                <p className="page-eyebrow">Blog Content</p>
                <h3 id="blog-modal-title">
                  {editingBlogId ? "Edit Blog" : "Add Blog"}
                </h3>
              </div>

              <button
                className="ghost-button"
                onClick={closeBlogModal}
                type="button"
              >
                Close
              </button>
            </div>

            <form className="product-form" onSubmit={handleBlogSubmit}>
              <div className="tab-content">
                <div className="form-grid">
                  <label className="form-field">
                    <span>
                      Title <small className="text-red-500">*</small>
                    </span>

                    <input
                      name="title"
                      onChange={handleBlogFormChange}
                      placeholder="Enter blog title"
                      value={blogForm.title || ""}
                      onBlur={() => {
                        setBlogForm({
                          ...blogForm,
                          slug: slugify(blogForm.title),
                        });
                      }}
                    />
                  </label>

                  <label className="form-field">
                    <span>URL slug</span>
                    <input
                      name="slug"
                      value={blogForm.slug}
                      placeholder="auto-generated if empty"
                      onChange={handleBlogFormChange}
                      onBlur={() => {
                        setBlogForm({
                          ...blogForm,
                          slug: blogForm.slug
                            ? slugify(blogForm.slug)
                            : slugify(blogForm.title),
                        });
                      }}
                    />
                  </label>
                  <label className="form-field">
                    <span>Author</span>
                    <input
                      name="author"
                      onChange={handleBlogFormChange}
                      value={blogForm.author}
                    />
                  </label>

                  <CloudinaryUploader
                    label="Featured Image"
                    onUpload={(url) => {
                      if (url) {
                        console.log(url);
                        setBlogForm({
                          ...blogForm,
                          image: Array.isArray(url) ? url[0] : url,
                        });
                      }
                    }}
                    onPreview={blogForm.image}
                    onUploadingChange={setImageUploading}
                  />

                  <label className="form-field full-width">
                    <span>Excerpt</span>

                    <textarea
                      name="excerpt"
                      onChange={handleBlogFormChange}
                      placeholder="Enter short description"
                      value={blogForm.excerpt || ""}
                    />
                  </label>

                  <div className="form-field full-width">
                    <span>Content</span>
                    <div className="border border-gray-300 rounded-md min-h-28 ">
                      <TextEditor
                        initialContent={blogForm.content}
                        onChange={(value) => {
                          setBlogForm({
                            ...blogForm,
                            content: value,
                          });
                        }}
                      />
                    </div>
                  </div>

                  <label className="form-field full-width">
                    <span>SEO Title</span>

                    <input
                      name="seoTitle"
                      onChange={handleBlogFormChange}
                      placeholder="Enter SEO title"
                      value={blogForm.seoTitle || ""}
                    />
                  </label>

                  <label className="form-field full-width">
                    <span>SEO Description</span>

                    <textarea
                      name="seoDescription"
                      onChange={handleBlogFormChange}
                      placeholder="Enter SEO description"
                      value={blogForm.seoDescription || ""}
                    />
                  </label>
                </div>
              </div>

              <div className="modal-panel__actions">
                <button
                  className="ghost-button"
                  onClick={closeBlogModal}
                  type="button"
                >
                  Cancel
                </button>
                {formErrors.title && (
                  <p className="text-red-500">{formErrors.title}</p>
                )}
                <button
                  disabled={imageUploading}
                  className={`primary-button ${imageUploading ? "bg-gray-400" : ""}`}
                  type="submit"
                >
                  {editingBlogId ? "Update Blog" : "Save Blog"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <BlogDetailsModal
        blog={selectedBlog}
        onClose={closeBlogDetails}
        onEdit={() => {
          if (!selectedBlog) return;
          closeBlogDetails();
          onEditBlog(selectedBlog);
        }}
      />
    </div>
  );
}
