import StarterKit from "@tiptap/starter-kit";
import { EditorProvider } from "../components/organisms/editor-global";
import { HashtagMention } from "../extensions/mentions";
import { type EditorContent, type Preset, useAppEditor } from "../hooks/use-app-editor";

// Bài viết không cho định dạng chữ — tắt hẳn bold/italic/underline để gỡ luôn
// phím tắt Ctrl+B / Ctrl+I / Ctrl+U, input rule markdown và mark khi paste.
const postPreset: Preset = {
  extensions: [
    StarterKit.configure({
      heading: false,
      codeBlock: false,
      italic: false,
      underline: false,
      link: { openOnClick: false },
    }),
  ],
  editorProps: {
    attributes: { class: 'prose-sm max-w-none focus:outline-none' },
  },
}

interface PostEditorProps {
  content: string
  onSave: (content: EditorContent) => void
  placeholder?: string
}

export function PostEditor({ content, onSave, placeholder }: PostEditorProps) {
  const editor = useAppEditor({
    preset: postPreset,
    initialContent: content,
    onChange: onSave,
    placeholder,
    extraExtensions: [HashtagMention],
  })

  return <EditorProvider editor={editor}>{null}</EditorProvider>
}
