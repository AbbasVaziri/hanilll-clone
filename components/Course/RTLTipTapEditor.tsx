"use client";

import { useEditor, EditorContent, EditorEvents, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import CharacterCount from "@tiptap/extension-character-count";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import { useEffect, useState } from "react";
import "@/components/styles/rtl-tiptap.css";
import ItalicIcon from "../icons/ItalicIcon";
import CodeIcon from "../icons/CodeIcon";
import LinkedIcon from "../icons/LinkedIcon";
import ImageIcon from "../icons/ImageIcon";
import Modal from "../reusableComponents/Modal";
import Cover from "../reusableComponents/Cover";
import ButtonForm from "../reusableComponents/Button";

interface RTLTipTapEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

const Toolbar: React.FC<{ editor: Editor | null }> = ({ editor }) => {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [isModalUpload, setIsModalUpload] = useState(false);
  const [isCompleatUpload, setIsCompleatUpload] = useState<string>("");

  const handelUploadImage = ({ url }: { url: string }) => {
    if (editor && url) {
      setIsCompleatUpload(url);
    }
    // setIsModalUpload(false);
  };

  const colors = [
    "#000000",
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF00FF",
    "#00FFFF",
    "#FFA500",
    "#800080",
    "#008000",
  ];

  if (!editor) return null;
  return (
    <div className="toolbar flex gap-2 p-2 border-b border-gray-200 bg-Neutral-2">
      {/* Undo/Redo */}
      <button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().chain().focus().undo().run()}
        className="p-1"
        title="Undo"
      >
        ↩
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().chain().focus().redo().run()}
        className="p-1"
        title="Redo"
      >
        ↪
      </button>

      {/* Text style dropdown - simplified */}
      <select
        className="p-1 border rounded text-sm font-normal leading-[140%]"
        onChange={(e) => {
          const value = e.target.value;
          if (value === "p") editor.chain().focus().setParagraph().run();
          else if (value === "h1")
            editor.chain().focus().toggleHeading({ level: 1 }).run();
          else if (value === "h2")
            editor.chain().focus().toggleHeading({ level: 2 }).run();
          else if (value === "h3")
            editor.chain().focus().toggleHeading({ level: 3 }).run();
        }}
      >
        <option value="p">Normal text</option>
        <option value="h1">Heading 1</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
      </select>

      {/* Alignment options */}
      <div className="flex border rounded">
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
          className={`p-1 ${editor.isActive({ textAlign: "left" }) ? "bg-gray-200" : ""}`}
          title="Align Left"
        >
          ⇐
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
          className={`p-1 ${editor.isActive({ textAlign: "center" }) ? "bg-gray-200" : ""}`}
          title="Align Center"
        >
          ⇔
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
          className={`p-1 ${editor.isActive({ textAlign: "right" }) ? "bg-gray-200" : ""}`}
          title="Align Right"
        >
          ⇒
        </button>
      </div>

      {/* Text formatting */}
      <div className="flex border rounded">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editor.can().chain().focus().toggleBold().run()}
          className={`p-1 ${editor.isActive("bold") ? "bg-gray-200" : ""}`}
          title="Bold"
        >
          <strong>B</strong>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editor.can().chain().focus().toggleItalic().run()}
          className={`p-1 ${editor.isActive("italic") ? "bg-gray-200" : ""}`}
          title="Italic"
        >
          <em>
            <ItalicIcon />
          </em>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`p-1 ${editor.isActive("underline") ? "bg-gray-200" : ""}`}
          title="Underline"
        >
          <u>U</u>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`p-1 ${editor.isActive("strike") ? "bg-gray-200" : ""}`}
          title="Strikethrough"
        >
          <s>S</s>
        </button>

        {/* Text color button */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="p-1 flex items-center h-full"
            title="Text Color"
          >
            <span className="w-4 h-4 rounded-sm bg-current"></span>
          </button>

          {showColorPicker && (
            <div className="absolute top-full left-0 mt-1 p-2 bg-white border rounded shadow-lg z-10 flex flex-wrap gap-1 w-[120px]">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className="w-5 h-5 border"
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    editor.chain().focus().setColor(color).run();
                    setShowColorPicker(false);
                  }}
                  title={color}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Code and special formatting */}
      <div className="flex border rounded">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={`p-1 ${editor.isActive("code") ? "bg-gray-200" : ""}`}
          title="Inline Code"
        >
          <CodeIcon />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-1 ${editor.isActive("blockquote") ? "bg-gray-200" : ""}`}
          title="Quote"
        >
          &ldquo;&rdquo;
        </button>
      </div>

      {/* Lists */}
      <div className="flex border rounded">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-1 ${editor.isActive("orderedList") ? "bg-gray-200" : ""}`}
          title="Ordered List"
        >
          1.
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-1 ${editor.isActive("bulletList") ? "bg-gray-200" : ""}`}
          title="Bullet List"
        >
          •
        </button>
      </div>

      {/* Links, images, and horizontal rule */}
      <div className="flex border rounded">
        <button
          type="button"
          onClick={() => {
            const url = window.prompt("URL");
            if (url) {
              editor.chain().focus().setLink({ href: url }).run();
            }
          }}
          className={`p-1 ${editor.isActive("link") ? "bg-gray-200" : ""}`}
          title="Link"
        >
          <LinkedIcon />
        </button>
        <button
          type="button"
          onClick={() => setIsModalUpload(true)}
          className="p-1"
          title="Image"
        >
          <ImageIcon />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className="p-1"
          title="Horizontal Rule"
        >
          —
        </button>
      </div>
      <Modal
        open={isModalUpload}
        onOpenChange={setIsModalUpload}
        title="بارگذاری تصویر"
      >
        <div className="p-4">
          <Cover
            title=""
            titleDescription="برای بارگذاری تصویر دوره اینجا کلیک کنید."
            description={
              <div className="flex flex-col gap-3">
                <p>حجم فایل کاور باید کمتر از 500 کیلوبایت باشد.</p>
                <p>عکس انتخابی باید دارای نسبت عرض به ارتفاع ۱۶:۹ باشد.</p>
                <p>(فرمت‌های مجاز: JPG , PNG)</p>
              </div>
            }
            onImageChange={(file, fileUrl) => {
              // setCoverImage(file);

              handelUploadImage({ url: fileUrl?.fileUrl ?? "" });
            }}
            maxSizeKB={500}
            allowedFormats={["jpeg", "jpg", "png"]}
            type="image"
          />
          <ButtonForm
            type="primary"
            onClick={() => {
              editor.chain().focus().setImage({ src: isCompleatUpload }).run();
              setIsModalUpload(false);
            }}
            disabled={!isCompleatUpload}
            className="w-full bg-blue-500 text-white p-2 rounded mt-4"
          >
            افزودن تصویر
          </ButtonForm>
        </div>
      </Modal>
    </div>
  );
};

const RTLTipTapEditor = ({
  content,
  onChange,
  placeholder = "توضیحات بیشتر درباره دوره را اینجا بنویسید...",
}: RTLTipTapEditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
        alignments: ["left", "center", "right"],
        defaultAlignment: "right",
      }),
      Link.configure({
        openOnClick: false,
      }),
      Image,
      CharacterCount.configure({
        limit: 2000,
      }),
      TextStyle,
      Color,
    ],
    content: content,
    onUpdate: ({ editor }: EditorEvents["update"]) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "rtl-editor min-h-[200px] p-4",
        dir: "rtl",
        "data-placeholder": placeholder,
      },
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  return (
    <>
      <div className="rtl-editor-container border rounded-md overflow-hidden">
        <Toolbar editor={editor} />
        <EditorContent editor={editor} />
        <div className="text-xs text-gray-400 p-2 text-left">
          {editor?.storage.characterCount?.characters()}/2000
        </div>
      </div>
    </>
  );
};

export default RTLTipTapEditor;
