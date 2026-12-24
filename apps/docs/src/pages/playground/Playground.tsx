import { useLayoutEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import type { DrawingStyle } from "scribble-elements";
import { drawingPalette } from "../drawingPalette";
import { Icon } from "../../components/Icon";
import { componentPath, componentNames, type Kind } from "../catalog";
import { CodePanel } from "./CodePanel";
import { ComponentLibrary } from "./ComponentLibrary";
import { generateExample } from "./example";
import { Inspector } from "./Inspector";
import "./playground.css";
import "./editor.css";
import "./inspector.css";
import {
  chartKinds,
  defaultSettings,
  getTextColor,
  isListKind,
  textStyle,
  type Settings,
  type UpdateSetting,
} from "./settings";
import { ComponentPreview } from "./Specimen";
import { useExampleEditor } from "./useExampleEditor";

// Keep work in progress when navigating to a guide and back in this tab.
type WorkspaceSettings = Partial<Record<Kind, Settings>>;
let session: { theme: DrawingStyle; settings: WorkspaceSettings } = {
  theme: "none",
  settings: {},
};

export function Playground() {
  const [params, setParams] = useSearchParams();
  const kind =
    componentNames.find((name) => name === params.get("component")) ?? "Button";
  const searchString = params.toString();
  const [theme, setTheme] = useState<DrawingStyle>(session.theme);
  const [settings, setSettings] = useState<WorkspaceSettings>(session.settings);
  useLayoutEffect(() => {
    session = { theme, settings };
  }, [theme, settings]);
  const [width, setWidth] = useState(100);
  const [clicks, setClicks] = useState(0);
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [view, setView] = useState<"preview" | "code">("preview");
  const [gridVisible, setGridVisible] = useState(true);
  const [previewVersion, setPreviewVersion] = useState(0);
  const workspaceHeading = useRef<HTMLHeadingElement>(null);
  const navigationToggle = useRef<HTMLButtonElement>(null);
  const focusSelectedHeading = useRef(false);
  useLayoutEffect(() => {
    if (focusSelectedHeading.current) {
      focusSelectedHeading.current = false;
      workspaceHeading.current?.focus();
    }
  }, [kind, navigationOpen]);
  const { background } = drawingPalette(theme);
  const defaults = defaultSettings(kind, theme);
  const s = settings[kind] ?? defaults;
  const update: UpdateSetting = (key, value) =>
    setSettings((prev) => ({
      ...prev,
      [kind]: { ...(prev[kind] ?? defaults), [key]: value },
    }));
  const textColor = getTextColor(s);
  const listDemo = isListKind(kind);
  const editor = useExampleEditor(generateExample(kind, s, theme), () => {
    setView("preview");
    workspaceHeading.current?.focus();
    setPreviewVersion((version) => version + 1);
  });
  const { edited, restoreProps } = editor;
  const onPress = () => setClicks((value) => value + 1);
  function reset() {
    restoreProps();
    setSettings((prev) => ({ ...prev, [kind]: { ...defaults } }));
    setClicks(0);
    setPreviewVersion((version) => version + 1);
  }
  useLayoutEffect(() => {
    restoreProps();
    setClicks(0);
  }, [kind]);
  function selectComponent(item: Kind) {
    if (item !== kind) {
      const next = new URLSearchParams(params);
      next.set("component", item);
      setParams(next);
    }
    if (navigationOpen && navigationToggle.current?.getClientRects().length) {
      focusSelectedHeading.current = true;
    }
    setNavigationOpen(false);
  }
  const workspaceActions = (
    <div className="toolbar-actions">
      <Link className="guide-next" to={componentPath(kind)}>
        <Icon name="book" /> Guide
      </Link>
      <button
        ref={navigationToggle}
        className="tool-button library-toggle"
        aria-label="Component library"
        aria-expanded={navigationOpen}
        aria-controls="component-sidebar"
        onClick={() => setNavigationOpen(!navigationOpen)}
      >
        <Icon name={navigationOpen ? "close" : "menu"} />
      </button>
    </div>
  );
  return (
    <div className="playground">
      <title>{kind + " playground | Scribble Elements"}</title>
      <ComponentLibrary
        kind={kind}
        navigationOpen={navigationOpen}
        navigationToggle={navigationToggle}
        selectComponent={selectComponent}
        onClose={() => setNavigationOpen(false)}
      />
      <main className="workspace" id="main" tabIndex={-1}>
        <div className="workbench">
          <div className="canvas-column panel">
            <div className="workspace-bar">
              <h1
                className="workspace-heading"
                ref={workspaceHeading}
                tabIndex={-1}
              >
                {kind}
              </h1>
              {workspaceActions}
            </div>
            <div className="preview-tools">
              <div
                className="view-switch"
                role="group"
                aria-label="Workspace view"
              >
                <button
                  aria-pressed={view === "preview"}
                  aria-controls="component-preview"
                  onClick={() => setView("preview")}
                >
                  <Icon name="grid" />
                  Preview
                </button>
                <button
                  aria-pressed={view === "code"}
                  aria-controls="component-code"
                  onClick={() => setView("code")}
                >
                  <Icon name="code" />
                  JSX
                </button>
                <Link
                  className="props-link"
                  to={{ search: searchString, hash: "#component-props" }}
                >
                  <Icon name="sliders" />
                  Props
                </Link>
              </div>
              {view === "preview" && (
                <button
                  className="tool-button grid-button"
                  aria-pressed={gridVisible}
                  onClick={() => setGridVisible(!gridVisible)}
                >
                  <Icon name="grid" />
                  Grid
                </button>
              )}
            </div>
            <section
              className="preview"
              id="component-preview"
              aria-label="Component preview"
              hidden={view !== "preview"}
            >
              <div className="canvas-frame">
                <div
                  className="stage"
                  data-theme={listDemo ? "none" : theme}
                  data-grid={gridVisible}
                  style={
                    {
                      "--paper": listDemo ? "var(--list-paper)" : background,
                      width: width + "%",
                    } as React.CSSProperties
                  }
                >
                  <div
                    className="specimen"
                    key={`${kind}-${previewVersion}`}
                    data-component={kind}
                    data-chart={chartKinds.has(kind)}
                    style={
                      !edited && textColor ? textStyle(textColor) : undefined
                    }
                  >
                    {edited ? (
                      <edited.editor.PreviewBoundary>
                        <edited.editor.EditedPreview
                          render={edited.render}
                          onPress={onPress}
                        />
                      </edited.editor.PreviewBoundary>
                    ) : (
                      <ComponentPreview
                        kind={kind}
                        settings={s}
                        theme={theme}
                        onPress={onPress}
                      />
                    )}
                  </div>
                </div>
              </div>
              <label className="canvas-scale">
                Canvas width
                <input
                  type="range"
                  min="40"
                  max="100"
                  value={width}
                  onChange={(event) => setWidth(Number(event.target.value))}
                />
                <output>{width}%</output>
              </label>
              {(kind === "Button" || (!listDemo && !edited)) && (
                <div className="preview-foot">
                  <div className="preview-meta">
                    {kind === "Button" && (
                      <span className="preview-status" role="status">
                        Clicks {clicks}
                      </span>
                    )}
                    {!listDemo && !edited && (
                      <span className="seed">
                        Seed <b>{s.seed}</b>
                      </span>
                    )}
                  </div>
                  {!listDemo && !edited && (
                    <button
                      className="text-btn"
                      onClick={() =>
                        update(
                          "seed",
                          ((s.seed + Math.floor(Math.random() * 9998)) % 9999) +
                            1,
                        )
                      }
                    >
                      <Icon name="dice" />
                      Shuffle sketch
                    </button>
                  )}
                </div>
              )}
            </section>
            <CodePanel editor={editor} visible={view === "code"} />
          </div>
          <Inspector
            key={kind + String(!!edited)}
            kind={kind}
            settings={s}
            update={update}
            reset={reset}
            edited={!!edited}
            restoreProps={restoreProps}
            theme={theme}
            onThemeChange={(value) => {
              setTheme(value);
              setSettings({});
              editor.clearCopy();
            }}
          />
        </div>
      </main>
    </div>
  );
}
