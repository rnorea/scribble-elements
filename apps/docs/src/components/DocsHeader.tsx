import { Container, Divider, GlyphText, ListItem, SketchIcon, UnorderedList } from "scribble-elements";
const monogramUrl = new URL("../../../../design/logos/scribble-se-pencil.svg", import.meta.url).href;
const navItems = [
  { label: "Docs", href: "/#get-started", icon: "book" },
  { label: "Components", href: "/components", icon: "cube" },
  { label: "Playground", href: "/playground", icon: "code" }
] as const;

export function DocsHeader({ active }: { active: string }) {
  return <nav className="notebook-nav" aria-label="Main">
    
    <a className="notebook-brand" href="/" aria-label="Scribble Element home">
      <Container edges="torn"  fillPreset="zigzagHeavy" strokeWidth={1}>
        <img className="notebook-monogram" src={monogramUrl} alt="" width={76} height={76} />
      </Container>
      <div>
        <span>Scribble</span>
        {/* <GlyphText height={40} text="Scribble" variant="filled" fill="ink" fillPreset="zigzag" seed={23} aria-hidden="true" /> */}
        <GlyphText className="semi" height={16} text="elements" variant="filled" fill="ink" fillPreset="zigzag" seed={23} aria-hidden="true" />
      </div>

    </a>
    <UnorderedList className="notebook-links" orientation="horizontal" hideMarker>
      {navItems.map(({ label, href, icon }, index) => <ListItem key={label}>
        <a href={href} aria-current={active === href ? "location" : undefined}>
          <Container className="nav-ellipse" stroke={'none'} seed={51 + index * 19} roughness={1.6}
            fill="#edc1b5" fillWeight={10} hachureGap={15} fillPreset={active === href ? "zigzag" : "none"}>
            <SketchIcon name={icon} size={22} ink="currentColor" seed={31} />{label}
          </Container>
        </a>
      </ListItem>)}
    </UnorderedList>
    <a href={import.meta.env.VITE_GITHUB_URL || "https://github.com/search?q=scribble-elements&type=repositories"}>GitHub</a>
    <Divider roughness={10} />
  </nav>;
}

