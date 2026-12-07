"use client";
import React, { ChangeEvent, FormEvent, useMemo, useState } from "react";
import {
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";
import { SectionCard } from "@/components/SectionCard";
import { CollectionInterface } from "@/helper/interface";
import { CloudinaryUploader } from "@/components/CloudinaryUploader";
import {
  useDeleteCollectionsMutation,
  useGetCollectionsQuery,
  usePatchCollectionsMutation,
  usePostCollectionsMutation,
} from "@/redux/api/collectionsApi";
import { toast } from "react-toastify";
import slugify from "@/helper/slugify";
import TextEditor from "@/components/TextEditor";

interface Product {
  id: string;
  collection?: string;
}

const emptyForm: CollectionInterface = {
  name: "",
  slug: "",
  image: "",
  description: "",
  fullDescription: "",
  specs: "",
  features: "",
  engineeringImage: "",
  seoTitle: "",
  seoDescription: "",
  seoContent: "",
  isLive: true,
};

export default function Page() {
  const products: any = [];
  const { data: collections, isLoading } = useGetCollectionsQuery();
  const [postCollection, {}] = usePostCollectionsMutation();
  const [patchCollection, {}] = usePatchCollectionsMutation();
  const [deleteCollection, {}] = useDeleteCollectionsMutation();

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<
    CollectionInterface["_id"] | undefined
  >(undefined);
  const [form, setForm] = useState<CollectionInterface>(emptyForm);
  const [formError, setFormError] = useState<string>("");
  const [uploading, setUploading] = useState(false);

  const productCountByCollection = useMemo<Record<string, number>>(() => {
    return products.reduce(
      (acc: any, product: any) => {
        const key = product.collection || "Uncategorized";
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );
  }, [products]);

  const openCreateModal = () => {
    setEditingId(undefined);
    setForm(emptyForm);
    setFormError("");
    setIsModalOpen(true);
  };

  const openEditModal = (collection: CollectionInterface) => {
    setEditingId(collection._id);

    setForm({
      name: collection.name || "",
      slug: collection.slug || "",
      image: collection.image || "",
      description: collection.description || "",
      fullDescription: collection.fullDescription || "",
      specs: collection.specs || "",
      features: collection.features || "",
      engineeringImage: collection.engineeringImage || "",
      seoTitle: collection.seoTitle || "",
      seoDescription: collection.seoDescription || "",
      seoContent: collection.seoContent || "",
      isLive: collection.isLive !== false,
    });

    setFormError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(undefined);
    setForm(emptyForm);
    setFormError("");
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = event.target;
    const checked =
      event.target instanceof HTMLInputElement ? event.target.checked : false;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    // if(name === "slug"){
    //   !value?setForm({...form,slug:slugify()}):
    // }
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    if (!form.name.trim()) {
      setFormError("Collection name is required.");
      return;
    }

    const payload: CollectionInterface = {
      name: form.name.trim(),
      slug: form.slug ? slugify(form.slug) : slugify(form.name),
      image: form.image,
      description: form.description?.trim(),
      fullDescription: form.fullDescription?.trim(),
      specs: form.specs?.trim(),
      features: form.features,
      engineeringImage: form.engineeringImage,
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
      seoContent: form.seoContent,
      isLive: form.isLive,
    };

    try {
      if (editingId) {
        await patchCollection({ _id: editingId, ...payload });
      } else {
        await postCollection(payload);
      }

      closeModal();
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Unable to save collection.",
      );
    }
  };

  const handleDelete = async (
    collection: CollectionInterface,
  ): Promise<void> => {
    const count = productCountByCollection[collection.name] || 0;

    if (count > 0) {
      window.alert(
        `"${collection.name}" has ${count} product(s). Reassign or delete those products before removing this collection.`,
      );
      return;
    }

    const confirmed = window.confirm(
      `Delete collection "${collection.name}"? This cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await deleteCollection(collection._id);
    } catch (error) {
      window.alert(
        error instanceof Error ? error.message : "Unable to delete collection.",
      );
    }
  };
  return (
    <>
      <div className="page-stack">
        <SectionCard
          action={
            <button
              className="primary-button"
              onClick={openCreateModal}
              type="button"
            >
              <HiOutlinePlus />
              Add Collection
            </button>
          }
          description="These categories match the website navbar. Product URLs use /products/category-slug (e.g. /products/delivery-bags)."
          title="Collections"
        >
          <div className="collection-grid">
            {collections?.map((collection) => (
              <article className="collection-card" key={collection._id}>
                <div className="collection-card__header">
                  <h3>{collection.name}</h3>

                  <span
                    className={`status-badge ${
                      collection.isLive !== false ? "is-green" : ""
                    }`}
                  >
                    {collection.isLive !== false ? "Live on site" : "Hidden"}
                  </span>
                </div>

                <p className="collection-card__slug">/{collection.slug}</p>

                <p>{productCountByCollection[collection.name] || 0} products</p>

                {collection.description && <p>{collection.description}</p>}

                <div className="table-actions">
                  <button
                    aria-label={`Edit ${collection.name}`}
                    className="icon-button"
                    onClick={() => openEditModal(collection)}
                    type="button"
                  >
                    <HiOutlinePencilSquare />
                  </button>

                  <button
                    aria-label={`Delete ${collection.name}`}
                    className="icon-button danger"
                    onClick={() => handleDelete(collection)}
                    type="button"
                  >
                    <HiOutlineTrash />
                  </button>
                </div>
              </article>
            ))}

            {collections?.length === 0 && (
              <p className="mobile-product-empty">
                No collections yet. Create one to organize website categories.
              </p>
            )}
          </div>
        </SectionCard>
      </div>

      {isModalOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={closeModal}
        >
          <div
            className="modal-panel"
            role="dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-panel__header">
              <div>
                <p className="page-eyebrow">Website category</p>
                <h3>{editingId ? "Edit collection" : "Add collection"}</h3>
              </div>

              <button
                className="ghost-button"
                onClick={closeModal}
                type="button"
              >
                Close
              </button>
            </div>

            <form className="product-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label className="form-field">
                  <span>Name *</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field">
                  <span>URL slug</span>
                  <input
                    name="slug"
                    value={form.slug}
                    placeholder="auto-generated if empty"
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field full-width">
                  <span>Short description</span>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field full-width">
                  <span>Full description</span>
                  <textarea
                    name="fullDescription"
                    value={form.fullDescription}
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field full-width">
                  <span>Features (one per line)</span>
                  <textarea
                    name="features"
                    value={form.features}
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field full-width">
                  <span>Specs</span>
                  <input
                    name="specs"
                    value={form.specs}
                    onChange={handleChange}
                  />
                </label>

                <CloudinaryUploader
                  label="Image"
                  onUpload={(url) => {
                    setForm({
                      ...form,
                      image: Array.isArray(url) ? url[0] : url,
                    });
                  }}
                  onPreview={form.image}
                  onUploadingChange={setUploading}
                />

                <CloudinaryUploader
                  label="Engineer Image"
                  onUpload={(url) => {
                    setForm({ ...form, engineeringImage: Array.isArray(url) ? url[0] : url });
                  }}
                  onUploadingChange={setUploading}
                  onPreview={form.engineeringImage}
                />

                <label className="form-field full-width">
                  <span>SEO Title</span>
                  <input
                    name="seoTitle"
                    value={form.seoTitle}
                    placeholder="Enter SEO Title"
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field full-width">
                  <span>SEO Description</span>
                  <textarea
                    name="seoDescription"
                    value={form.seoDescription}
                    placeholder="Enter SEO Description"
                    onChange={handleChange}
                  />
                </label>

                <div className="form-field full-width">
                  <span>SEO Content</span>
                  <div className="border border-gray-300 rounded-md min-h-28 ">
                    <TextEditor
                      initialContent={form.seoContent}
                      onChange={(value) => {
                        setForm({
                          ...form,
                          seoContent: value,
                        });
                      }}
                    />
                  </div>
                </div>

                <label className="form-field">
                  <span>Visible on website</span>

                  <label className="table-toggle">
                    <input
                      type="checkbox"
                      name="isLive"
                      checked={form.isLive}
                      onChange={handleChange}
                    />

                    <span className="toggle-slider" />
                  </label>
                </label>
              </div>

              {formError && (
                <p className="form-error text-red-600">{formError}</p>
              )}

              <div className="modal-panel__actions">
                <button
                  className="ghost-button"
                  onClick={closeModal}
                  type="button"
                >
                  Cancel
                </button>

                <button
                  className="primary-button"
                  type="submit"
                  disabled={uploading}
                >
                  {editingId ? "Update collection" : "Save collection"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
