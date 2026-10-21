import type { Editor, Extensions } from "@tiptap/core"
import { useEffect } from "react"
import { type EditorContent, useAppEditor } from "../../hooks/use-app-editor"
import { fullPreset } from "../../preset/full"
import { minimalPreset } from "../../preset/minimal"
import { EditorProvider } from "./editor-global"


const presets = { full: fullPreset, minimal: minimalPreset }

interface EditorRootProps {
  variant: keyof typeof presets
  initialContent?: object | string
  onChange?: (content: EditorContent) => void
  editable?: boolean
  placeholder?: string
  debounceMs?: number
  extraExtensions?: Extensions
  autoFocus?: boolean
  onEditorReady?: (editor: Editor | null) => void
  className?: string
}

export function EditorRoot({
  variant,
  initialContent,
  onChange,
  editable,
  placeholder,
  debounceMs,
  extraExtensions,
  autoFocus,
  onEditorReady,
  className,
}: EditorRootProps) {
  const editor = useAppEditor({
    preset: presets[variant],
    initialContent,
    onChange,
    editable,
    placeholder,
    debounceMs,
    extraExtensions,
    autoFocus,
  })

  useEffect(() => {
    onEditorReady?.(editor)
  }, [editor])

  return (
    <EditorProvider editor={editor} className={className}>
      {variant === 'full'}
    </EditorProvider>
  )
}