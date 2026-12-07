"use client";
import React, {
  ChangeEvent,
  MouseEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";

export interface Product {
  _id: string;
  name: string;
  sku: string;
  alias?: string;
  collection: string;
  collectionSlug?: string;
  subcategory?: string;
  stock: number;
  price: number;
  compareAtPrice?: number;
  isLive?: boolean;
  images?: (string | File)[];
  assets?: (string | File)[];
  features?: string[];
  description?: string;
  height?: string;
  width?: string;
  dimensions?: string;
  [key: string]: unknown;
}

export interface Variant {
  name: string;
  values: string[];
}

export interface ProductForm {
  name: string;
  sku: string;
  alias: string;
  collection: string;
  collectionSlug: string;
  subcategory: string;
  stock: string;
  price: string;
  compareAtPrice: string;
  description: string;
  featuresText: string;
  assets: (File | string)[];
  assetUrl: string;
  height: string;
  width: string;
  dimensions: string;
  variants: Variant[];
  isLive: boolean;
}

export const initialProductForm: ProductForm = {
  name: "",
  sku: "",
  alias: "",
  collection: "",
  collectionSlug: "",
  subcategory: "",
  stock: "",
  price: "",
  compareAtPrice: "",
  description: "",
  featuresText: "",
  assets: [],
  assetUrl: "",
  height: "",
  width: "",
  dimensions: "",
  variants: [{ name: "", values: [] }],
  isLive: false,
};

interface CollectionOption {
  name: string;
  slug: string;
}

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [collectionOptions, setCollectionOptions] = useState<
    CollectionOption[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] =
    useState<ProductForm>(initialProductForm);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);

  // ---- Data loading ----
  useEffect(() => {
    async function loadData() {
      try {
        const [productsRes, collectionsRes] = await Promise.all([
          fetch("/api/products", { cache: "no-store" }),
          fetch("/api/collections", { cache: "no-store" }),
        ]);

        if (!productsRes.ok)
          throw new Error(`Products request failed: ${productsRes.status}`);
        const productsData = await productsRes.json();
        setProducts(Array.isArray(productsData) ? productsData : []);

        if (collectionsRes.ok) {
          const collectionsData = await collectionsRes.json();
          setCollectionOptions(
            Array.isArray(collectionsData)
              ? collectionsData.map((c: any) => ({
                  name: c.name,
                  slug: c.slug,
                }))
              : [],
          );
        }
      } catch (err) {
        console.error("Failed to load products:", err);
        setLoadError("Could not load products.");
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // ---- Helpers ----
  const getImageSrc = (image?: string | File): string | null => {
    if (!image) return null;
    if (typeof image === "string") return image;
    return URL.createObjectURL(image);
  };

  const getFirstImageAsset = (product: Product): string | File | undefined => {
    const list =
      (product.assets as (string | File)[]) ||
      (product.images as (string | File)[]) ||
      [];
    return list.find((asset) => {
      if (typeof asset !== "string") return true;
      return (
        asset.startsWith("data:image") ||
        /\.(jpg|jpeg|png|webp|gif|svg)(\?|$)/i.test(asset)
      );
    });
  };

  const getSaleTag = (product: Product): string => {
    const compareAt = Number(product.compareAtPrice || 0);
    const price = Number(product.price || 0);
    if (!compareAt || compareAt <= price || price <= 0) return "-";
    const discount = Math.round(((compareAt - price) / compareAt) * 100);
    return `${discount}% OFF`;
  };

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) => {
      const name = String(product.name || "").toLowerCase();
      const sku = String(product.sku || "").toLowerCase();
      const alias = String(product.alias || "").toLowerCase();
      const collection = String(product.collection || "").toLowerCase();
      return (
        name.includes(query) ||
        sku.includes(query) ||
        alias.includes(query) ||
        collection.includes(query)
      );
    });
  }, [products, searchTerm]);

  // ---- Actions ----
  const refreshProducts = async () => {
    const res = await fetch("/api/products", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    }
  };

  const handleAddProduct = () => {
    setEditingProductId(null);
    setProductForm(initialProductForm);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProductId(product._id);
    setProductForm({
      name: product.name || "",
      sku: product.sku || "",
      alias: product.alias || "",
      collection: product.collection || "",
      collectionSlug: product.collectionSlug || "",
      subcategory: product.subcategory || "",
      stock: String(product.stock ?? ""),
      price: String(product.price ?? ""),
      compareAtPrice: product.compareAtPrice
        ? String(product.compareAtPrice)
        : "",
      description: String(product.description ?? ""),
      featuresText: Array.isArray(product.features)
        ? product.features.join("\n")
        : "",
      assets: (product.assets as (string | File)[]) || [],
      assetUrl: "",
      height: String(product.height ?? ""),
      width: String(product.width ?? ""),
      dimensions: String(product.dimensions ?? ""),
      variants:
        Array.isArray(product.variants) && product.variants.length
          ? (product.variants as Variant[])
          : [{ name: "", values: [] }],
      isLive: product.isLive !== false,
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProductId(null);
  };

  const handleFormChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    setProductForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? target.checked : value,
    }));
  };

  const handleRemoveAsset = (index: number) => {
    setProductForm((current) => ({
      ...current,
      assets: current.assets.filter((_, i) => i !== index),
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors: Record<string, string> = {};
    if (!productForm.name.trim()) errors.name = "Name is required.";
    if (!productForm.sku.trim()) errors.sku = "SKU is required.";
    if (!productForm.collection.trim())
      errors.collection = "Collection is required.";
    if (!productForm.dimensions.trim())
      errors.dimensions = "Dimensions are required.";
    if (Number(productForm.price) <= 0)
      errors.price = "Price must be greater than zero.";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSaving(true);

    try {
      // Upload any newly-selected File objects; keep existing string URLs as-is
      const uploadedAssets: string[] = [];
      for (const asset of productForm.assets) {
        if (typeof asset === "string") {
          uploadedAssets.push(asset);
          continue;
        }
        const formData = new FormData();
        formData.append("file", asset);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (uploadRes.ok) {
          const data = await uploadRes.json();
          // adjust this field name to match your /api/upload response shape
          const url = data.url || data.secure_url || data.path;
          if (url) uploadedAssets.push(url);
        }
      }

      const payload = {
        name: productForm.name.trim(),
        sku: productForm.sku.trim().toUpperCase(),
        alias: productForm.alias.trim(),
        collection: productForm.collection.trim(),
        collectionSlug: productForm.collectionSlug.trim(),
        subcategory: productForm.subcategory.trim(),
        stock: Number(productForm.stock) || 0,
        price: Number(productForm.price),
        compareAtPrice: productForm.compareAtPrice
          ? Number(productForm.compareAtPrice)
          : null,
        description: productForm.description.trim(),
        features: productForm.featuresText
          .split("\n")
          .map((f) => f.trim())
          .filter(Boolean),
        assets: uploadedAssets,
        height: productForm.height.trim(),
        width: productForm.width.trim(),
        dimensions: productForm.dimensions.trim(),
        variants: productForm.variants.filter(
          (v) => v.name && v.values.length > 0,
        ),
        isLive: productForm.isLive,
      };

      if (editingProductId) {
        await fetch("/api/products", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ _id: editingProductId, ...payload }),
        });
      } else {
        await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      await refreshProducts();
      setIsModalOpen(false);
      setEditingProductId(null);
    } catch (err) {
      console.error("Failed to save product:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProduct = async (product: Product) => {
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    try {
      await fetch(`/api/products?id=${product._id}`, { method: "DELETE" });
      await refreshProducts();
    } catch (err) {
      console.error("Failed to delete product:", err);
    }
  };

  const handleToggleLive = async (id: string) => {
    const product = products.find((p) => p._id === id);
    if (!product) return;
    try {
      await fetch("/api/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ _id: id, isLive: !(product.isLive !== false) }),
      });
      await refreshProducts();
    } catch (err) {
      console.error("Failed to toggle live status:", err);
    }
  };

  const handleRowClick = (
    event: MouseEvent<HTMLTableRowElement>,
    product: Product,
  ) => {
    if (
      (event.target as HTMLElement).closest(
        "button,input,label,select,textarea,a",
      )
    )
      return;
    setSelectedProduct(product);
  };

  // ---- Render ----
  if (isLoading) {
    return (
      <div className="page-stack">
        <p>Loading Products...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="page-stack">
        <p>{loadError}</p>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="page-eyebrow">Mandatory product fields</p>
          <h1 className="text-2xl font-bold">Products</h1>
        </div>
        <button
          className="primary-button"
          onClick={handleAddProduct}
          type="button"
        >
          <HiOutlinePlus />
          Add Product
        </button>
      </div>

      <div className="list-toolbar mb-4">
        <input
          aria-label="Search products"
          className="list-search-input border rounded px-3 py-2"
          type="text"
          placeholder="Search by product name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="table-wrapper products-table-wrapper overflow-x-auto">
        <table className="product-table w-full text-left text-sm">
          <thead>
            <tr>
              <th className="py-2">Image</th>
              <th>Product</th>
              <th>SKU</th>
              <th>Alias</th>
              <th>Category</th>
              <th>Subcategory</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Compare at</th>
              <th>Sale</th>
              <th>Live</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr
                key={product._id}
                className="clickable-row border-t cursor-pointer"
                onClick={(event) => handleRowClick(event, product)}
              >
                <td className="py-2">
                  <div className="product-image-cell w-12 h-12">
                    {getFirstImageAsset(product) ? (
                      <img
                        src={getImageSrc(getFirstImageAsset(product)) ?? ""}
                        alt={product.name}
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      <div className="product-image-placeholder w-full h-full bg-gray-100 flex items-center justify-center rounded text-xs">
                        EC
                      </div>
                    )}
                  </div>
                </td>
                <td>{product.name}</td>
                <td>{product.sku}</td>
                <td>{product.alias || "-"}</td>
                <td>{product.collection}</td>
                <td>{product.subcategory || "-"}</td>
                <td>{product.stock}</td>
                <td>Rs. {product.price}</td>
                <td>
                  {product.compareAtPrice
                    ? `Rs. ${product.compareAtPrice}`
                    : "-"}
                </td>
                <td>{getSaleTag(product)}</td>
                <td>
                  <label className="table-toggle">
                    <input
                      type="checkbox"
                      checked={product.isLive !== false}
                      onClick={(event) => event.stopPropagation()}
                      onChange={() => handleToggleLive(product._id)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </td>
                <td>
                  <div className="table-actions flex gap-2">
                    <button
                      type="button"
                      title="Edit"
                      className="icon-button"
                      aria-label={`Edit ${product.name}`}
                      onClick={(event: MouseEvent<HTMLButtonElement>) => {
                        event.stopPropagation();
                        handleEditProduct(product);
                      }}
                    >
                      <HiOutlinePencilSquare />
                    </button>
                    <button
                      type="button"
                      title="Delete"
                      className="icon-button danger"
                      aria-label={`Delete ${product.name}`}
                      onClick={(event: MouseEvent<HTMLButtonElement>) => {
                        event.stopPropagation();
                        handleDeleteProduct(product);
                      }}
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={12} className="py-6 text-center text-gray-500">
                  No products found{searchTerm ? ` for "${searchTerm}"` : ""}.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Simple inline modal for add/edit, since ProductModal.tsx isn't wired up yet */}
      {isModalOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={handleCloseModal}
        >
          <div
            className="modal-panel bg-white rounded-lg p-6 max-w-2xl mx-auto mt-20 max-h-[85vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold mb-4">
              {editingProductId ? "Edit product" : "Add product"}
            </h3>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col">
                  <span>Product name *</span>
                  <input
                    name="name"
                    onChange={handleFormChange}
                    value={productForm.name}
                    className="border rounded px-2 py-1"
                  />
                  {formErrors.name && (
                    <small className="text-red-500">{formErrors.name}</small>
                  )}
                </label>
                <label className="flex flex-col">
                  <span>SKU *</span>
                  <input
                    name="sku"
                    onChange={handleFormChange}
                    value={productForm.sku}
                    className="border rounded px-2 py-1"
                  />
                  {formErrors.sku && (
                    <small className="text-red-500">{formErrors.sku}</small>
                  )}
                </label>
                <label className="flex flex-col">
                  <span>Alias </span>
                  <input
                    name="alias"
                    onChange={handleFormChange}
                    value={productForm.alias}
                    placeholder=""
                    className="border rounded px-2 py-1"
                  />
                </label>
                <label className="flex flex-col">
                  <span>Collection *</span>
                  <select
                    name="collection"
                    value={productForm.collection}
                    onChange={(e) => {
                      const selected = collectionOptions.find(
                        (c) => c.name === e.target.value,
                      );
                      setProductForm((current) => ({
                        ...current,
                        collection: e.target.value,
                        collectionSlug: selected?.slug || "",
                      }));
                    }}
                    className="border rounded px-2 py-1"
                  >
                    <option value="">Select category</option>
                    {collectionOptions.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {formErrors.collection && (
                    <small className="text-red-500">
                      {formErrors.collection}
                    </small>
                  )}
                </label>
                <label className="flex flex-col">
                  <span>Subcategory</span>
                  <input
                    name="subcategory"
                    onChange={handleFormChange}
                    value={productForm.subcategory}
                    className="border rounded px-2 py-1"
                  />
                </label>
                <label className="flex flex-col">
                  <span>Stock</span>
                  <input
                    type="number"
                    name="stock"
                    onChange={handleFormChange}
                    value={productForm.stock}
                    className="border rounded px-2 py-1"
                  />
                </label>
                <label className="flex flex-col">
                  <span>Price *</span>
                  <input
                    type="number"
                    name="price"
                    onChange={handleFormChange}
                    value={productForm.price}
                    className="border rounded px-2 py-1"
                  />
                  {formErrors.price && (
                    <small className="text-red-500">{formErrors.price}</small>
                  )}
                </label>
                <label className="flex flex-col">
                  <span>Dimensions *</span>
                  <input
                    name="dimensions"
                    onChange={handleFormChange}
                    value={productForm.dimensions}
                    placeholder="e.g. 10x20x5"
                    className="border rounded px-2 py-1"
                  />
                  {formErrors.dimensions && (
                    <small className="text-red-500">
                      {formErrors.dimensions}
                    </small>
                  )}
                </label>
                <label className="flex flex-col">
                  <span>Publish live</span>
                  <input
                    type="checkbox"
                    name="isLive"
                    checked={productForm.isLive}
                    onChange={handleFormChange}
                  />
                </label>

                <label className="flex flex-col col-span-2">
                  <span>Key features (one per line)</span>
                  <textarea
                    name="featuresText"
                    onChange={handleFormChange}
                    value={productForm.featuresText}
                    placeholder="One feature per line (shown as bullet points on website)"
                    className="border rounded px-2 py-1"
                    rows={4}
                  />
                </label>

                <label className="flex flex-col col-span-2">
                  <span>Product images</span>
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.webp"
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      const files = Array.from(e.target.files ?? []).slice(
                        0,
                        8,
                      );
                      setProductForm((current) => ({
                        ...current,
                        assets: [...current.assets, ...files],
                      }));
                      e.target.value = "";
                    }}
                    className="border rounded px-2 py-1"
                  />
                </label>

                {productForm.assets.length > 0 && (
                  <div className="col-span-2 flex flex-wrap gap-3 mt-1">
                    {productForm.assets.map((asset, index) => {
                      const src =
                        typeof asset === "string"
                          ? asset
                          : URL.createObjectURL(asset);
                      return (
                        <div key={index} className="relative w-20 h-20">
                          <img
                            src={src}
                            alt={`asset-${index + 1}`}
                            className="w-full h-full object-cover rounded border"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveAsset(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                            aria-label={`Remove image ${index + 1}`}
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                <label className="flex flex-col col-span-2">
                  <span>Description</span>
                  <textarea
                    name="description"
                    onChange={handleFormChange}
                    value={productForm.description}
                    className="border rounded px-2 py-1"
                  />
                </label>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="ghost-button"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={isSaving}
                >
                  {isSaving
                    ? "Saving..."
                    : editingProductId
                      ? "Update product"
                      : "Save product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Simple details view */}
      {selectedProduct && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="modal-panel bg-white rounded-lg p-6 max-w-xl mx-auto mt-20"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold mb-4">{selectedProduct.name}</h3>
            <p>SKU: {selectedProduct.sku}</p>
            <p>Collection: {selectedProduct.collection}</p>
            <p>Price: Rs. {selectedProduct.price}</p>
            <p>Stock: {selectedProduct.stock}</p>
            <p>Status: {selectedProduct.isLive !== false ? "Live" : "Draft"}</p>

            {selectedProduct.assets &&
              (selectedProduct.assets as string[]).length > 0 && (
                <div className="mt-3">
                  <p className="font-semibold mb-2">Images:</p>
                  <div className="flex flex-wrap gap-2">
                    {(selectedProduct.assets as string[]).map((asset, i) => (
                      <img
                        key={i}
                        src={asset}
                        alt={`${selectedProduct.name} ${i + 1}`}
                        className="w-20 h-20 object-cover rounded border"
                      />
                    ))}
                  </div>
                </div>
              )}

            {selectedProduct.features &&
              selectedProduct.features.length > 0 && (
                <div className="mt-3">
                  <p className="font-semibold">Features:</p>
                  <ul className="list-disc list-inside">
                    {selectedProduct.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
            <button
              className="ghost-button mt-4"
              onClick={() => setSelectedProduct(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
