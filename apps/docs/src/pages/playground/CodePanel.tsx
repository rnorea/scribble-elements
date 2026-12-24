import { Icon } from "../../components/Icon";
import type { useExampleEditor } from "./useExampleEditor";

import { Highlight } from "../CodeBlock";
export function CodePanel({
  editor,
  visible,
}: {
  editor: ReturnType<typeof useExampleEditor>;
  visible: boolean;
}) {
  const {
    edited,
    code,
    copy,
    copied,
    draft,
    applying,
    editError,
    applyCode,
    closeEditor,
    startEditing,
    changeDraft,
  } = editor;
  return (
    <section
      className="code-panel"
      id="component-code"
      aria-labelledby="code-heading"
      hidden={!visible}
    >
      <div className="section-head">
        <h2 id="code-heading">
          <Icon name="code" size={18} />
          {edited ? "Edited code" : "Generated code"} <span>JSX</span>
        </h2>
        <div className="code-actions">
          {draft === null ? (
            <>
              <button className="copy-button" onClick={startEditing}>
                Edit code
              </button>
              <button className="copy-button" onClick={copy}>
                <Icon name={copied === "Copied" ? "check" : "copy"} size={14} />
                <span aria-live="polite">{copied || "Copy code"}</span>
              </button>
            </>
          ) : (
            <>
              <button className="copy-button" onClick={closeEditor}>
                Cancel
              </button>
              <button
                className="copy-button"
                onClick={applyCode}
                disabled={applying}
              >
                {applying ? "Applying…" : "Apply code"}
              </button>
            </>
          )}
        </div>
      </div>
      {draft === null ? (
        <pre>
          <code id="example">
            <Highlight code={code} />
          </code>
        </pre>
      ) : (
        <textarea
          className="code-editor"
          aria-label="Edit example JSX"
          spellCheck={false}
          autoFocus
          value={draft}
          disabled={applying}
          onChange={(event) => changeDraft(event.target.value)}
        />
      )}
      {editError && (
        <p className="code-error" role="alert">
          {editError}
        </p>
      )}
    </section>
  );
}
