"use client";

import { BlogInterface } from "@/helper/interface";
import { HiOutlinePencilSquare } from "react-icons/hi2";
import TextEditor from "./TextEditor";

interface BlogDetailsModalProps {
  blog: BlogInterface | null;
  onClose: () => void;
  onEdit: () => void;
}

export function BlogDetailsModal({
  blog,
  onClose,
  onEdit,
}: BlogDetailsModalProps) {
  if (!blog) return null;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-panel__header mb-5">
          <div>
            <p className="page-eyebrow">Blog Details</p>
            <h3>{blog.title}</h3>
          </div>

          <button className="ghost-button" onClick={onClose} type="button">
            Close
          </button>
        </div>

        <div className="product-details-shell">
          <div className="product-detail-section">
            <div className="product-detail-grid">
              <div className="detail-row">
                <span>Author</span>
                <p>{blog.author || "-"}</p>
              </div>

              <div className="detail-row">
                <span>Status</span>
                <p>{blog.status || "Draft"}</p>
              </div>

              <div className="detail-row full-width">
                <span>Excerpt</span>
                <p className="detail-long-text">{blog.excerpt || "-"}</p>
              </div>

              <div className="form-field full-width">
                <span>Content</span>
                <div className="border border-gray-300 rounded-md min-h-28 ">
                  <style jsx global>{`
                    .bn-editor {
                      padding-inline: 10px !important;
                    }
                  `}</style>
                  {
                    blog.content?<TextEditor
                    initialContent={blog.content}
                    editable={false}
                  />: <p className="ml-3">-</p> 
                  }
                  
                </div>
              </div>

            </div>
          </div>

          <div className="product-detail-section">
            <div className="product-details-extras">
              <div className="detail-row full-width">
                <span>SEO Title</span>
                <p className="detail-long-text">{blog.seoTitle || "-"}</p>
              </div>

              <div className="detail-row full-width">
                <span>SEO Description</span>
                <p className="detail-long-text">{blog.seoDescription || "-"}</p>
              </div>

              <div className="detail-row full-width">
                <span>Image</span>

                {blog.image ? (
                  <div className="asset-gallery__grid">
                    <article key={`blog-image`} className="asset-card is-image">
                      <div className="asset-card__media">
                        <img alt={`blog-image`} src={blog.image} />
                      </div>
                    </article>
                  </div>
                ) : (
                  <p>-</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-panel__actions">
          <button className="ghost-button" onClick={onClose} type="button">
            Close
          </button>

          <button
            aria-label="Edit blog details"
            className="ghost-button details-edit-button"
            onClick={onEdit}
            title="Edit details"
            type="button"
          >
            <HiOutlinePencilSquare />
            Edit Details
          </button>
        </div>
      </div>
    </div>
  );
}
