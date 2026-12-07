"use client";

import React, { useEffect, useMemo, useState, ChangeEvent, FormEvent } from "react";
import { getSubcategories } from "@/app/api/adminApi";
import { getSubcategoriesForSlug } from "@/config/defaultCatalog";
import type { ProductForm, Variant } from "@/app/products/page"; // adjust path to wherever ProductForm/Variant are exported from

export interface CollectionOption {
  name: string;
  slug: string;
}

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFormSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onFormChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void;
  productForm: ProductForm;
  formErrors: Record<string, string>;
  editingProductId: string | null;
  collectionOptions?: CollectionOption[];
}

export function ProductModal({
  isOpen,
  onClose,
  onFormSubmit,
  onFormChange,
  productForm,
  formErrors,
  editingProductId,
  collectionOptions = [],
}: ProductModalProps) {
  const [activeTab, setActiveTab] = useState<"product">("product");
  const [variants, setVariants] = useState<Variant[]>(
    productForm.variants || [{ name: "", values: [] }],
  );
  const [newValue, setNewValue] = useState<Record<number, string>>({});
  const [createNewSubcategory, setCreateNewSubcategory] = useState(false);
  const [subcategoryOptions, setSubcategoryOptions] = useState<string[]>([]);
  const [subcategoriesLoading, setSubcategoriesLoading] = useState(false);

  const selectedCategory = useMemo(
    () => collectionOptions.find((item) => item.name === productForm.collection),
    [collectionOptions, productForm.collection],
  );

  const collectionSlug = productForm.collectionSlug || selectedCategory?.slug || "";

  useEffect(() => {
    if (!isOpen || !collectionSlug) {
      setSubcategoryOptions([]);
      setSubcategoriesLoading(false);
      return undefined;
    }

    let isActive = true;
    setSubcategoriesLoading(true);

    getSubcategories(collectionSlug)
      .then((items: { name: string }[]) => {
        if (!isActive) return;
        const fromApi = items.map((item) => item.name);
        setSubcategoryOptions(
          fromApi.length > 0 ? fromApi : getSubcategoriesForSlug(collectionSlug),
        );
      })
      .catch(() => {
        if (!isActive) return;
        setSubcategoryOptions(getSubcategoriesForSlug(collectionSlug));
      })
      .finally(() => {
        if (!isActive) return;
        setSubcategoriesLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [isOpen, collectionSlug]);

  const emitChange = (name: string, value: unknown) => {
    onFormChange({
      target: { name, value },
    } as unknown as ChangeEvent<HTMLInputElement>);
  };

  const handleAddVariant = () => {
    const newVariants = [...variants, { name: "", values: [] }];
    setVariants(newVariants);
    emitChange("variants", newVariants);
  };

  const handleRemoveVariant = (index: number) => {
    const newVariants = variants.filter((_, i) => i !== index);
    setVariants(newVariants);
    emitChange("variants", newVariants);
  };

  const handleVariantNameChange = (index: number, value: string) => {
    const newVariants = variants.map((variant, i) =>
      i === index ? { ...variant, name: value } : variant,
    );
    setVariants(newVariants);
    emitChange("variants", newVariants);
  };

  const handleAddValue = (index: number) => {
    const value = newValue[index]?.trim();
    if (!value) return;

    const newVariants = variants.map((variant, i) => {
      if (i === index && !variant.values.includes(value)) {
        return { ...variant, values: [...variant.values, value] };
      }
      return variant;
    });
    setVariants(newVariants);
    emitChange("variants", newVariants);
    setNewValue({ ...newValue, [index]: "" });
  };

  const handleRemoveValue = (variantIndex: number, valueIndex: number) => {
    const newVariants = variants.map((variant, i) => {
      if (i === variantIndex) {
        return {
          ...variant,
          values: variant.values.filter((_, idx) => idx !== valueIndex),
        };
      }
      return variant;
    });
    setVariants(newVariants);
    emitChange("variants", newVariants);
  };

  const generateCombinations = (): string[] => {
    if (variants.length === 0 || variants.some((v) => !v.name || v.values.length === 0)) {
      return [];
    }
    const combinations = variants.reduce<string[][]>((acc, variant) => {
      if (!acc.length) return variant.values.map((v) => [v]);
      return acc.flatMap((combo) => variant.values.map((v) => [...combo, v]));
    }, []);
    return combinations.map((combo) => combo.join(" / "));
  };

  const combinations = generateCombinations();

  const getAssetSrc = (asset?: string | File): string => {
    if (!asset) return "";
    if (typeof asset === "string") return asset;
    return URL.createObjectURL(asset);
  };

  const isVideoAsset = (asset?: string | File): boolean => {
    if (!asset) return false;
    if (typeof asset !== "string") {
      return asset.type?.startsWith("video/") || /\.mp4$/i.test(asset.name || "");
    }
    return asset.startsWith("data:video") || /\.mp4(\?|$)/i.test(asset);
  };

  const handleRemoveAsset = (removeIndex: number) => {
    const nextAssets = (productForm.assets || []).filter((_, index) => index !== removeIndex);
    emitChange("assets", nextAssets);
  };

  const getAssetName = (asset: string | File, index: number): string => {
    if (typeof asset === "string") {
      try {
        const url = new URL(asset);
        const lastPart = url.pathname.split("/").pop();
        return lastPart || `asset-${index + 1}`;
      } catch {
        return `asset-${index + 1}`;
      }
    }
    return asset?.name || `asset-${index + 1}`;
  };

  const addAssetUrl = () => {
    const nextUrl = (productForm.assetUrl || "").trim();
    if (!nextUrl) return;

    emitChange("assets", [...(productForm.assets || []), nextUrl]);
    emitChange("assetUrl", "");
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <div className="modal-panel__header">
          <div>
            <p className="page-eyebrow">Mandatory product fields</p>
            <h3 id="product-modal-title">
              {editingProductId ? "Edit product" : "Add product"}
            </h3>
          </div>
          <button className="ghost-button" onClick={onClose} type="button">
            Close
          </button>
        </div>

        <form className="product-form" onSubmit={onFormSubmit}>
          <div className="tabs">
            <button
              type="button"
              className={activeTab === "product" ? "active" : ""}
              onClick={() => setActiveTab("product")}
            >
              Product
            </button>
          </div>

          {activeTab === "product" && (
            <div className="tab-content">
              <div className="form-grid">
                <label className="form-field">
                  <span>Product name *</span>
                  <input
                    name="name"
                    onChange={onFormChange}
                    placeholder="Enter product name"
                    value={productForm.name}
                  />
                  {formErrors.name ? <small>{formErrors.name}</small> : null}
                </label>

                <label className="form-field">
                  <span>SKU *</span>
                  <input
                    name="sku"
                    onChange={onFormChange}
                    placeholder="Enter unique SKU"
                    value={productForm.sku}
                  />
                  {formErrors.sku ? <small>{formErrors.sku}</small> : null}
                </label>

                <label className="form-field">
                  <span>Website category *</span>
                  <small className="field-hint">
                    Same as navbar — URL will be /products/category-slug
                  </small>
                  <div className="collection-select-wrapper">
                    <select
                      name="collection"
                      onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                        const selected = collectionOptions.find(
                          (item) => item.name === e.target.value,
                        );
                        emitChange("collection", e.target.value);
                        emitChange("collectionSlug", selected?.slug || "");
                        emitChange("subcategory", "");
                        setCreateNewSubcategory(false);
                      }}
                      value={productForm.collection}
                      required
                    >
                      <option value="">Select category</option>
                      {collectionOptions.map((col) => (
                        <option key={col.slug} value={col.name}>
                          {col.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {productForm.collectionSlug ? (
                    <small className="field-hint">
                      Page URL: /products/{productForm.collectionSlug}
                    </small>
                  ) : null}
                  {formErrors.collection ? <small>{formErrors.collection}</small> : null}
                </label>

                <label className="form-field">
                  <span>Subcategory *</span>
                  <small className="field-hint">
                    {productForm.collection
                      ? `Options for ${productForm.collection} only`
                      : "Select a category first"}
                  </small>
                  {createNewSubcategory ? (
                    <div className="new-collection-input">
                      <input
                        name="subcategory"
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                          emitChange("subcategory", e.target.value)
                        }
                        placeholder="Enter new subcategory name"
                        value={productForm.subcategory}
                        disabled={!productForm.collection}
                        autoFocus
                      />
                      <button
                        type="button"
                        className="cancel-new-btn"
                        onClick={() => {
                          setCreateNewSubcategory(false);
                          emitChange("subcategory", "");
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <div className="collection-select-wrapper">
                      <select
                        name="subcategory"
                        onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                          if (e.target.value === "__new__") {
                            setCreateNewSubcategory(true);
                            emitChange("subcategory", "");
                            return;
                          }
                          emitChange("subcategory", e.target.value);
                        }}
                        value={productForm.subcategory}
                        disabled={!productForm.collection || subcategoriesLoading}
                      >
                        <option value="">
                          {subcategoriesLoading
                            ? "Loading subcategories..."
                            : "Select subcategory"}
                        </option>
                        {subcategoryOptions.map((name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ))}
                        <option value="__new__">+ Add new subcategory</option>
                      </select>
                    </div>
                  )}
                  {formErrors.subcategory ? <small>{formErrors.subcategory}</small> : null}
                </label>

                <label className="form-field">
                  <span>Stock *</span>
                  <input
                    min="0"
                    name="stock"
                    onChange={onFormChange}
                    placeholder="Enter stock"
                    type="number"
                    value={productForm.stock}
                  />
                  {formErrors.stock ? <small>{formErrors.stock}</small> : null}
                </label>

                <label className="form-field">
                  <span>Price *</span>
                  <input
                    min="1"
                    name="price"
                    onChange={onFormChange}
                    placeholder="Enter price"
                    type="number"
                    value={productForm.price}
                  />
                  {formErrors.price ? <small>{formErrors.price}</small> : null}
                </label>

                <label className="form-field">
                  <span>Compare at price</span>
                  <input
                    min="0"
                    name="compareAtPrice"
                    onChange={onFormChange}
                    placeholder="Enter compare at price"
                    type="number"
                    value={productForm.compareAtPrice || ""}
                  />
                </label>

                <label className="form-field full-width">
                  <span>Product description *</span>
                  <textarea
                    name="description"
                    onChange={onFormChange}
                    placeholder="Shown on the website under this subcategory"
                    value={productForm.description || ""}
                  />
                  {formErrors.description ? <small>{formErrors.description}</small> : null}
                </label>

                <label className="form-field full-width">
                  <span>Key features</span>
                  <textarea
                    name="featuresText"
                    onChange={onFormChange}
                    placeholder="One feature per line (shown as bullet points on website)"
                    value={productForm.featuresText || ""}
                  />
                </label>

                <label className="form-field full-width">
                  <span>Assets (Images/Videos) *</span>
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.webp,.mp4"
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      const files = Array.from(e.target.files ?? []).slice(0, 8);
                      emitChange("assets", [...(productForm.assets || []), ...files]);
                    }}
                  />
                  {formErrors.assets ? <small>{formErrors.assets}</small> : null}
                </label>

                <label className="form-field full-width">
                  <span>Asset URL (Image/Video)</span>
                  <div className="dimension-input">
                    <input
                      name="assetUrl"
                      onChange={onFormChange}
                      placeholder="https://example.com/file.webp or .mp4"
                      value={productForm.assetUrl || ""}
                    />
                    <button type="button" className="ghost-button" onClick={addAssetUrl}>
                      Add URL
                    </button>
                  </div>
                </label>

                <label className="form-field full-width">
                  <span>Selected assets</span>
                  {(productForm.assets || []).length === 0 ? (
                    <textarea readOnly placeholder="No assets selected yet" />
                  ) : (
                    <div className="asset-gallery">
                      <div className="asset-gallery__summary">
                        <span>{(productForm.assets || []).length} files selected</span>
                        <span>Preview ready</span>
                      </div>
                      <div className="asset-gallery__grid">
                        {(productForm.assets || []).map((asset, index) => {
                          const previewSrc = getAssetSrc(asset);
                          const isVideo = isVideoAsset(asset);
                          const label = getAssetName(asset, index);

                          return (
                            <article
                              key={`${label}-${index}`}
                              className={`asset-card ${isVideo ? "is-video" : "is-image"}`}
                            >
                              <div className="asset-card__media">
                                <button
                                  type="button"
                                  className="asset-remove"
                                  onClick={() => handleRemoveAsset(index)}
                                  aria-label={`Remove ${label}`}
                                >
                                  x
                                </button>
                                {isVideo ? (
                                  <video preload="metadata" src={previewSrc} />
                                ) : (
                                  <img src={previewSrc} alt={`asset-${index + 1}`} />
                                )}
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </label>

                <label className="form-field">
                  <span>Height *</span>
                  <input
                    name="height"
                    onChange={onFormChange}
                    placeholder="Enter height"
                    value={productForm.height || ""}
                  />
                  {formErrors.height ? <small>{formErrors.height}</small> : null}
                </label>

                <label className="form-field">
                  <span>Width *</span>
                  <input
                    name="width"
                    onChange={onFormChange}
                    placeholder="Enter width"
                    value={productForm.width || ""}
                  />
                  {formErrors.width ? <small>{formErrors.width}</small> : null}
                </label>

                <label className="form-field">
                  <span>Publish on website</span>
                  <label className="table-toggle">
                    <input
                      checked={Boolean(productForm.isLive)}
                      name="isLive"
                      onChange={onFormChange}
                      type="checkbox"
                    />
                    <span className="toggle-slider" />
                  </label>
                  <small>Only live products appear on the public website.</small>
                </label>

                <label className="form-field">
                  <span>Dimensions *</span>
                  <div className="dimension-input">
                    <input
                      name="dimensions"
                      onChange={onFormChange}
                      placeholder="e.g., 10 x 20 x 5"
                      value={productForm.dimensions || ""}
                    />
                    <select
                      name="dimensionUnit"
                      onChange={onFormChange}
                      value={(productForm as any).dimensionUnit || "cm"}
                    >
                      <option value="cm">cm</option>
                      <option value="in">in</option>
                    </select>
                  </div>
                  {formErrors.dimensions ? <small>{formErrors.dimensions}</small> : null}
                </label>

                <label className="form-field full-width">
                  <span>Variants</span>
                  <div className="variants-container">
                    <div className="variants-header">
                      <span>Option</span>
                      <span>Values</span>
                    </div>
                    {variants.map((variant, index) => (
                      <div key={index} className="variant-row">
                        <div className="variant-option">
                          <input
                            type="text"
                            placeholder="e.g., Color, Size"
                            value={variant.name}
                            onChange={(e) => handleVariantNameChange(index, e.target.value)}
                          />
                          {variants.length > 1 && (
                            <button
                              type="button"
                              className="remove-variant"
                              onClick={() => handleRemoveVariant(index)}
                            >
                              ×
                            </button>
                          )}
                        </div>
                        <div className="variant-values">
                          <div className="values-tags">
                            {variant.values.map((value, valueIndex) => (
                              <span key={valueIndex} className="value-tag">
                                {value}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveValue(index, valueIndex)}
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                          <div className="add-value-input">
                            <input
                              type="text"
                              placeholder="Add values and press Enter"
                              value={newValue[index] || ""}
                              onChange={(e) =>
                                setNewValue({ ...newValue, [index]: e.target.value })
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  handleAddValue(index);
                                }
                              }}
                            />
                            <button type="button" onClick={() => handleAddValue(index)}>
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    <button type="button" className="add-variant" onClick={handleAddVariant}>
                      + Add another option
                    </button>
                    {combinations.length > 0 && (
                      <div className="combinations-preview">
                        <span className="combinations-label">
                          Combinations ({combinations.length})
                        </span>
                        <div className="combinations-list">
                          {combinations.map((combo, index) => (
                            <span key={index} className="combination-tag">
                              {combo}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </label>
              </div>
            </div>
          )}

          <div className="modal-panel__actions">
            <button className="ghost-button" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="primary-button" type="submit">
              {editingProductId ? "Update product" : "Save product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}