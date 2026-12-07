"use client";

import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";

import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";

interface EditorProps {
  initialContent?: string;
  onChange?: (content: string) => void;
  editable?:boolean;
}

export default function TextEditor({
  initialContent,
  onChange,
  editable,
}: EditorProps) {
  const editor = useCreateBlockNote({
    uploadFile: async (file) => {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Image upload failed");
      }

      const data = await response.json();

      return data.url;
    },

    initialContent: initialContent ? JSON.parse(initialContent) : undefined,
  });

  return (
    <BlockNoteView
      theme="light"
      editor={editor}
      editable={editable}
      onChange={() => {
        const content = JSON.stringify(editor.document);
        onChange?.(content);
      }}
    />
    
  );
}
