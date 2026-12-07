// 
"use client";

import React, { ChangeEvent, useEffect, useState } from "react";
import { HiOutlineTrash } from "react-icons/hi2";

import {
  DndContext,
  closestCenter,
  DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

interface CloudinaryUploaderProps {
  label: string;
  multiple?: boolean;
  onUpload: (urls: string | string[]) => void;
  onUploadingChange?: (uploading: boolean) => void;
  onPreview?: string | string[];
}

// =========================
// Sortable Image
// =========================

interface SortableImageProps {
  url: string;
  index: number;
  onRemove: () => void;
}

const SortableImage = ({
  url,
  index,
  onRemove,
}: SortableImageProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: url,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="relative group h-24 w-24 rounded-md border overflow-hidden cursor-grab active:cursor-grabbing"
    >
      <img
        src={url}
        alt={`Preview ${index + 1}`}
        className="h-full w-full object-cover pointer-events-none"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full opacity-80 hover:opacity-100 transition-opacity"
        title="Remove image"
      >
        <HiOutlineTrash className="h-4 w-4" />
      </button>

      {/* Image order */}
      <span className="absolute bottom-1 left-1 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded">
        {index + 1}
      </span>
    </div>
  );
};

// =========================
// Main Component
// =========================

export const CloudinaryUploader: React.FC<
  CloudinaryUploaderProps
> = ({
  label,
  multiple = false,
  onUpload,
  onUploadingChange,
  onPreview = multiple ? [] : "",
}) => {
  const [uploading, setUploading] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);

  useEffect(() => {
    if (Array.isArray(onPreview)) {
      setPreviews(onPreview.filter(Boolean));
    } else if (typeof onPreview === "string" && onPreview) {
      setPreviews([onPreview]);
    } else {
      setPreviews([]);
    }
  }, [onPreview]);

  // =========================
  // Upload
  // =========================

  const handleChange = async (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const files = e.target.files;

    if (!files || files.length === 0) return;

    setUploading(true);
    onUploadingChange?.(true);

    try {
      const uploadPromises = Array.from(files).map(
        async (file) => {
          const formData = new FormData();

          formData.append("file", file);

          const response = await fetch("/api/upload", {
            method: "POST",
            body: formData,
          });

          const data = await response.json();

          if (!response.ok || !data.url) {
            throw new Error(
              data.message || "Upload failed",
            );
          }

          return data.url as string;
        },
      );

      const uploadedUrls = await Promise.all(
        uploadPromises,
      );

      if (multiple) {
        const updatedList = [
          ...previews,
          ...uploadedUrls,
        ];

        setPreviews(updatedList);
        onUpload(updatedList);
      } else {
        const singleUrl = uploadedUrls[0];

        setPreviews([singleUrl]);
        onUpload(singleUrl);
      }

      e.target.value = "";
    } catch (error) {
      console.error("Upload Error:", error);
      alert("Image upload failed.");
    } finally {
      setUploading(false);
      onUploadingChange?.(false);
    }
  };

  // =========================
  // Remove
  // =========================

  const handleRemove = async (
    indexToRemove: number,
  ) => {
    try {
      const response = await fetch("/api/upload", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: previews[indexToRemove],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Delete failed",
        );
      }

      const updatedPreviews = previews.filter(
        (_, index) => index !== indexToRemove,
      );

      setPreviews(updatedPreviews);

      if (multiple) {
        onUpload(updatedPreviews);
      } else {
        onUpload("");
      }
    } catch (error) {
      console.error(
        "Error deleting image:",
        error,
      );
    }
  };

  // =========================
  // Drag End
  // =========================

  const handleDragEnd = (
    event: DragEndEvent,
  ) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = previews.findIndex(
      (url) => url === active.id,
    );

    const newIndex = previews.findIndex(
      (url) => url === over.id,
    );

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    const updatedList = arrayMove(
      previews,
      oldIndex,
      newIndex,
    );

    setPreviews(updatedList);

    // Parent को नया order देना
    onUpload(updatedList);
  };

  return (
    <div className="flex flex-col gap-4">
      <label className="form-field full-width">
        <span className="mb-1 font-medium">
          {label}
        </span>

        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          onChange={handleChange}
          disabled={uploading}
          className="disabled:opacity-50"
        />
      </label>

      {/* Uploading Status */}

      {uploading && (
        <p className="text-sm animate-pulse">
          Uploading images...
        </p>
      )}

      {/* Images */}

      {previews.length > 0 && (
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={previews}
            strategy={rectSortingStrategy}
          >
            <div className="flex flex-wrap gap-3">
              {previews.map((url, index) => (
                <SortableImage
                  key={`${url}-${index}`}
                  url={url}
                  index={index}
                  onRemove={() =>
                    handleRemove(index)
                  }
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
};