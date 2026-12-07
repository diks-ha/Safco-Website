"use client";

import { useEffect, useState, ChangeEvent } from "react";
import { HiOutlinePencilSquare } from "react-icons/hi2";
import type { Product } from "@/app/products/page"; // adjust path to wherever Product is exported from

interface ProductDraft {
  name: string;
  sku: string;
  collection: string;
  stock: string;
  price: string;
  compareAtPrice: string;
  description: string;
  height: string;
  width: string;
  dimensions: string;
  isLive: boolean;
}

const createDraft = (product: Product | null): ProductDraft => ({
  name: product?.name || "",
  sku: product?.sku || "",
  collection: product?.collection || "",
  stock: String(product?.stock ?? ""),
  price: String(product?.price ?? ""),
  compareAtPrice: product?.compareAtPrice ? String(product.compareAtPrice) : "",
  description: String(product?.description ?? ""),
  height: String(product?.height ?? ""),
  width: String(product?.width ?? ""),
  dimensions: String(product?.dimensions ?? ""),
  isLive: product?.isLive !== false,
});

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onSave: (productId: string, payload: Partial<Product>) => Promise<Product>;
}

export function ProductDetailsModal({
  product,
  onClose,
  onSave,
}: ProductDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<ProductDraft>(createDraft(product));
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraft(createDraft(product));
    setIsEditing(false);
    setError("");
    setIsSaving(false);
  }, [product]);

  if (!product) {
    return null;
  }

  const getAssetSrc = (asset?: string | File): string => {
    if (!asset) return "";
    if (typeof asset === "string") return asset;
    return URL.createObjectURL(asset);
  };

  const isVideoAsset = (asset?: string | File): boolean => {
    if (!asset) return false;
    if (typeof asset !== "string") {
      return (
        asset.type?.startsWith("video/") || /\.mp4$/i.test(asset.name || "")
      );
    }
    return asset.startsWith("data:video") || /\.mp4(\?|$)/i.test(asset);
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = event.target;
    const checked = (event.target as HTMLInputElement).checked;
    setDraft((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleStartEdit = () => {
    setDraft(createDraft(product));
    setError("");
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraft(createDraft(product));
    setError("");
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!draft.name.trim() || !draft.sku.trim() || !draft.collection.trim()) {
      setError("Name, SKU, and collection are required.");
      return;
    }

    if (Number(draft.stock) < 0) {
      setError("Stock cannot be negative.");
      return;
    }

    if (Number(draft.price) <= 0) {
      setError("Price should be greater than zero.");
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      const payload: Partial<Product> = {
        name: draft.name.trim(),
        sku: draft.sku.trim().toUpperCase(),
        collection: draft.collection.trim(),
        stock: Number(draft.stock),
        price: Number(draft.price),
        compareAtPrice: draft.compareAtPrice
          ? Number(draft.compareAtPrice)
          : undefined,
        description: draft.description.trim(),
        height: draft.height.trim(),
        width: draft.width.trim(),
        dimensions: draft.dimensions.trim(),
        isLive: draft.isLive,
      };

      await onSave(product._id, payload);
      setIsEditing(false);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save product details.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const assets: (string | File)[] = product.assets || product.images || [];
  const variants = Array.isArray((product as any).variants)
    ? ((product as any).variants as { name?: string; values?: string[] }[])
    : [];

  const displayVariantPairs = variants
    .map((variant) => ({
      name: String(variant?.name || "").trim(),
      values: Array.isArray(variant?.values)
        ? variant.values
            .map((value) => String(value || "").trim())
            .filter(Boolean)
        : [],
    }))
    .filter((variant) => variant.name && variant.values.length > 0)
    .flatMap((variant) =>
      variant.values.map((value) => ({
        label: `${variant.name} - ${value}`,
      })),
    );

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-panel__header">
          <div>
            <p className="page-eyebrow">Product Details</p>
            <h3>{product.name}</h3>
          </div>
          <button className="ghost-button" onClick={onClose} type="button">
            Close
          </button>
        </div>

        {isEditing ? (
          <div className="form-grid">
            <label className="form-field">
              <span>Product name</span>
              <input name="name" onChange={handleChange} value={draft.name} />
            </label>
            <label className="form-field">
              <span>SKU</span>
              <input name="sku" onChange={handleChange} value={draft.sku} />
            </label>
            <label className="form-field">
              <span>Collection</span>
              <input
                name="collection"
                onChange={handleChange}
                value={draft.collection}
              />
            </label>
            <label className="form-field">
              <span>Stock</span>
              <input
                min="0"
                name="stock"
                onChange={handleChange}
                type="number"
                value={draft.stock}
              />
            </label>
            <label className="form-field">
              <span>Price</span>
              <input
                min="1"
                name="price"
                onChange={handleChange}
                type="number"
                value={draft.price}
              />
            </label>
            <label className="form-field">
              <span>Compare at price</span>
              <input
                min="0"
                name="compareAtPrice"
                onChange={handleChange}
                type="number"
                value={draft.compareAtPrice}
              />
            </label>
            <label className="form-field">
              <span>Height</span>
              <input
                name="height"
                onChange={handleChange}
                value={draft.height}
              />
            </label>
            <label className="form-field">
              <span>Width</span>
              <input name="width" onChange={handleChange} value={draft.width} />
            </label>
            <label className="form-field full-width">
              <span>Dimensions</span>
              <input
                name="dimensions"
                onChange={handleChange}
                value={draft.dimensions}
              />
            </label>
            <label className="form-field full-width">
              <span>Description</span>
              <textarea
                name="description"
                onChange={handleChange}
                value={draft.description}
              />
            </label>
            <label className="live-toggle full-width">
              <input
                checked={draft.isLive}
                name="isLive"
                onChange={handleChange}
                type="checkbox"
              />
              <span className="toggle-label">
                {draft.isLive ? "Live" : "Draft"}
              </span>
            </label>
          </div>
        ) : (
          <div className="product-details-shell">
            <div className="product-detail-section">
              <div className="product-detail-grid">
                <div className="detail-row">
                  <span>SKU</span>
                  <p>{product.sku || "-"}</p>
                </div>
                <div className="detail-row">
                  <span>Collection</span>
                  <p>{product.collection || "-"}</p>
                </div>
                <div className="detail-row">
                  <span>Stock</span>
                  <p>{product.stock ?? 0}</p>
                </div>
                <div className="detail-row">
                  <span>Price</span>
                  <p>Rs. {product.price ?? 0}</p>
                </div>
                <div className="detail-row">
                  <span>Compare at</span>
                  <p>
                    {product.compareAtPrice
                      ? `Rs. ${product.compareAtPrice}`
                      : "-"}
                  </p>
                </div>
                <div className="detail-row">
                  <span>Status</span>
                  <p>{product.isLive !== false ? "Live" : "Draft"}</p>
                </div>
                <div className="detail-row full-width">
                  <span>Description</span>
                  <p>{String((product as any).description || "-")}</p>
                </div>
                <div className="detail-row">
                  <span>Height</span>
                  <p>{String((product as any).height || "-")}</p>
                </div>
                <div className="detail-row">
                  <span>Width</span>
                  <p>{String((product as any).width || "-")}</p>
                </div>
                <div className="detail-row full-width">
                  <span>Dimensions</span>
                  <p>{String((product as any).dimensions || "-")}</p>
                </div>
              </div>
            </div>

            <div className="product-detail-section">
              <div className="product-details-extras">
                <div className="detail-row">
                  <span>Variants</span>
                  {displayVariantPairs.length === 0 ? (
                    <p>-</p>
                  ) : (
                    <div className="values-tags">
                      {displayVariantPairs.map((variantPair, index) => (
                        <span
                          key={`${variantPair.label}-${index}`}
                          className="value-tag"
                        >
                          {variantPair.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="detail-row">
                  <span>Assets</span>
                  {assets.length === 0 ? (
                    <p>-</p>
                  ) : (
                    <div className="asset-gallery__grid">
                      {assets.map((asset, index) => {
                        const src = getAssetSrc(asset);
                        const isVideo = isVideoAsset(asset);
                        return (
                          <article
                            key={`preview-${index}`}
                            className={`asset-card ${isVideo ? "is-video" : "is-image"}`}
                          >
                            <div className="asset-card__media">
                              {isVideo ? (
                                <video preload="metadata" src={src} />
                              ) : (
                                <img alt={`asset-${index + 1}`} src={src} />
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {error ? <p className="modal-error">{error}</p> : null}

        <div className="modal-panel__actions">
          {isEditing ? (
            <>
              <button
                className="ghost-button"
                onClick={handleCancelEdit}
                type="button"
              >
                Cancel
              </button>
              <button
                className="primary-button"
                disabled={isSaving}
                onClick={handleSave}
                type="button"
              >
                {isSaving ? "Saving..." : "Save details"}
              </button>
            </>
          ) : (
            <>
              <button className="ghost-button" onClick={onClose} type="button">
                Close
              </button>
              <button
                aria-label="Edit product details"
                className="ghost-button details-edit-button"
                onClick={handleStartEdit}
                title="Edit details"
                type="button"
              >
                <HiOutlinePencilSquare />
                Edit details
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
