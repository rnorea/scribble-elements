import { useEffect, useRef, useState } from "react";
import type * as PreviewEditor from "./editedPreview";

export function useExampleEditor(generatedCode: string, onApply: () => void) {
  const [copied, setCopied] = useState("");
  const [draft, setDraft] = useState<string | null>(null);
  const [editError, setEditError] = useState("");
  const [applying, setApplying] = useState(false);
  const [edited, setEdited] = useState<{
    code: string;
    editor: typeof PreviewEditor;
    render: ReturnType<typeof PreviewEditor.compilePreview>;
  } | null>(null);
  const applyRequest = useRef(0);
  const code = edited?.code ?? generatedCode;
  function closeEditor() {
    applyRequest.current++;
    setDraft(null);
    setEditError("");
    setApplying(false);
  }
  async function applyCode() {
    if (draft === null) return;
    const request = ++applyRequest.current;
    setApplying(true);
    try {
      const editor = await import("./editedPreview");
      const render = editor.compilePreview(draft);
      if (request !== applyRequest.current) return;
      setEdited({ code: draft, editor, render });
      onApply();
      closeEditor();
    } catch (error) {
      if (request !== applyRequest.current) return;
      setEditError(
        error instanceof Error
          ? error.message
          : "The example could not be applied.",
      );
      setApplying(false);
    }
  }
  function restoreProps() {
    closeEditor();
    setEdited(null);
    setCopied("");
  }
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(""), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied("Copied");
    } catch {
      const block = document.getElementById("example");
      if (block) {
        const range = document.createRange();
        range.selectNodeContents(block);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
      setCopied("Code selected");
    }
  }
  return {
    edited,
    code,
    copy,
    copied,
    draft,
    applying,
    editError,
    applyCode,
    closeEditor,
    restoreProps,
    clearCopy: () => setCopied(""),
    startEditing: () => {
      setDraft(code);
      setCopied("");
    },
    changeDraft: (value: string) => {
      setDraft(value);
      setEditError("");
    },
  };
}
