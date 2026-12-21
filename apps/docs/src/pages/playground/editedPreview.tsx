import {
  Component,
  createElement,
  Fragment,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import * as ts from "typescript";
import {
  Alert,
  Badge,
  BarChart,
  Button,
  Card,
  Checkbox,
  Container,
  DateInput,
  Divider,
  Glyph,
  GlyphText,
  Image,
  LineChart,
  ListItem,
  OrderedList,
  PercentagePie,
  PieChart,
  Progress,
  RadioGroup,
  Select,
  SketchIcon,
  SketchProvider,
  Switch,
  Tabs,
  TextArea,
  TextField,
  TimeInput,
  UnorderedList,
} from "scribble-elements";

const tags = {
  Alert,
  Badge,
  BarChart,
  Button,
  Card,
  Checkbox,
  Container,
  DateInput,
  Divider,
  Glyph,
  GlyphText,
  Image,
  LineChart,
  ListItem,
  OrderedList,
  PercentagePie,
  PieChart,
  Progress,
  RadioGroup,
  Select,
  SketchIcon,
  SketchProvider,
  Switch,
  Tabs,
  TextArea,
  TextField,
  TimeInput,
  UnorderedList,
  div: "div",
  span: "span",
  p: "p",
  strong: "strong",
  em: "em",
  option: "option",
} as const;

type PreviewState = { open: boolean; toggle: () => void; onPress: () => void };
type Render = (state: PreviewState) => ReactNode;

function propertyName(node: ts.Node) {
  if (
    ts.isIdentifier(node) ||
    ts.isStringLiteral(node) ||
    ts.isNumericLiteral(node)
  )
    return node.text;
  throw new Error("Use a literal property name.");
}

function readValue(node: ts.Expression, state: PreviewState): unknown {
  if (ts.isParenthesizedExpression(node))
    return readValue(node.expression, state);
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isIdentifier(node) && node.text === "open") return state.open;
  if (
    ts.isPrefixUnaryExpression(node) &&
    ts.isNumericLiteral(node.operand) &&
    (node.operator === ts.SyntaxKind.MinusToken ||
      node.operator === ts.SyntaxKind.PlusToken)
  ) {
    return Number(node.getText());
  }
  if (ts.isArrayLiteralExpression(node))
    return node.elements.map((item) => readValue(item, state));
  if (ts.isObjectLiteralExpression(node))
    return Object.fromEntries(
      node.properties.map((prop) => {
        if (!ts.isPropertyAssignment(prop))
          throw new Error("Use explicit properties in objects.");
        return [propertyName(prop.name), readValue(prop.initializer, state)];
      }),
    );
  if (
    ts.isJsxElement(node) ||
    ts.isJsxSelfClosingElement(node) ||
    ts.isJsxFragment(node)
  ) {
    return renderJsx(node, state);
  }
  throw new Error(
    "Use JSX, text, numbers, booleans, arrays, or objects for prop values.",
  );
}

function renderJsx(
  node: ts.JsxElement | ts.JsxSelfClosingElement | ts.JsxFragment,
  state: PreviewState,
): ReactNode {
  const children = ts.isJsxSelfClosingElement(node)
    ? []
    : node.children.flatMap((child) => {
        if (ts.isJsxText(child)) {
          const text = child.getText();
          return /[\r\n]/.test(text)
            ? text
                .split(/\r?\n/)
                .map((line) => line.trim())
                .filter(Boolean)
                .join(" ")
            : text;
        }
        if (ts.isJsxExpression(child))
          return child.expression
            ? [readValue(child.expression, state) as ReactNode]
            : [];
        return renderJsx(child, state);
      });
  if (ts.isJsxFragment(node)) return createElement(Fragment, null, ...children);
  const opening = ts.isJsxElement(node) ? node.openingElement : node;
  const name = opening.tagName.getText();
  if (!Object.hasOwn(tags, name))
    throw new Error("Unknown preview component: " + name);
  const props = Object.fromEntries(
    opening.attributes.properties.map((attribute) => {
      if (!ts.isJsxAttribute(attribute))
        throw new Error("Write each prop explicitly.");
      const key = attribute.name.getText();
      const value = attribute.initializer;
      if (
        key === "onClick" &&
        name === "Button" &&
        value &&
        ts.isJsxExpression(value) &&
        value.expression?.getText().replace(/\s/g, "") ===
          "()=>setOpen(value=>!value)"
      ) {
        return [key, state.toggle];
      }
      if (
        /^on/i.test(key) ||
        ["ref", "dangerouslySetInnerHTML", "srcDoc", "__proto__"].includes(key)
      ) {
        throw new Error("Unsupported preview prop: " + key);
      }
      if (!value) return [key, true];
      if (ts.isStringLiteral(value)) return [key, value.text];
      if (ts.isJsxExpression(value))
        return [
          key,
          value.expression ? readValue(value.expression, state) : undefined,
        ];
      return [key, renderJsx(value, state)];
    }),
  );
  if (name === "Button") props.onClick ??= state.onPress;
  const tag = tags[name as keyof typeof tags];
  return createElement(
    tag as string | ComponentType<Record<string, unknown>>,
    props,
    ...children,
  );
}

export function compilePreview(code: string): Render {
  const source = ts.createSourceFile(
    "preview.tsx",
    code,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  ) as ts.SourceFile & {
    parseDiagnostics: readonly ts.Diagnostic[];
  };
  const diagnostic = source.parseDiagnostics[0];
  if (diagnostic)
    throw new Error(
      ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"),
    );

  const statements = source.statements.filter(
    (statement) => !ts.isImportDeclaration(statement),
  );
  const statement = statements[0];
  if (statements.length !== 1) throw new Error("Use one JSX example.");
  const expression = ts.isExpressionStatement(statement)
    ? statement.expression
    : ts.isFunctionDeclaration(statement) &&
        statement.name?.text === "IconToggle"
      ? statement.body?.statements.find(ts.isReturnStatement)?.expression
      : undefined;
  let root = expression;
  while (root && ts.isParenthesizedExpression(root)) root = root.expression;
  if (
    !root ||
    !(
      ts.isJsxElement(root) ||
      ts.isJsxSelfClosingElement(root) ||
      ts.isJsxFragment(root)
    )
  ) {
    throw new Error("Use a JSX element for the preview.");
  }
  const jsx = root;
  const render: Render = (state) => renderJsx(jsx, state);
  render({ open: false, toggle() {}, onPress() {} });
  return render;
}

export function EditedPreview({
  render,
  onPress,
}: {
  render: Render;
  onPress: () => void;
}) {
  const [open, setOpen] = useState(false);
  return render({ open, toggle: () => setOpen((value) => !value), onPress });
}

export class PreviewBoundary extends Component<
  { children: ReactNode },
  { error: string | null }
> {
  state: { error: string | null } = { error: null };
  static getDerivedStateFromError(error: unknown) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "The edited example could not render.",
    };
  }
  render() {
    const { error } = this.state;
    return error ? <p role="alert">{error}</p> : this.props.children;
  }
}
