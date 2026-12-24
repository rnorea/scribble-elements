import { useEffect, useRef } from "react";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Glyph,
  PercentagePie,
  Progress,
  SketchIcon,
  Switch,
} from "scribble-elements";
import { Icon } from "../../components/Icon";

const pieces = [
  {
    name: "Cancel",
    art: (
      <Button shape="rounded" fill="#bdaaff" fillStyle="solid" seed={3}>
        Cancel
      </Button>
    ),
  },
  {
    name: "Blue switch",
    art: <Switch defaultChecked fill="#94adff" seed={4} />,
  },
  {
    name: "Save changes",
    art: (
      <Button
        className="pile-hatched"
        shape="rounded"
        fill="#ffda59"
        fillPreset="hachureDense"
        seed={5}
      >
        Save changes
      </Button>
    ),
  },
  {
    name: "New",
    art: (
      <Badge shape="pill" fill="#ffa59a" fillStyle="solid" seed={6}>
        New
      </Badge>
    ),
  },
  {
    name: "Done",
    art: (
      <Card shape="rounded" fill="#fffefa" fillStyle="solid" seed={7}>
        <Checkbox defaultChecked fill="#a6ecc6" seed={8}>
          Done
        </Checkbox>
      </Card>
    ),
  },
  {
    name: "Next",
    art: (
      <Button shape="pill" fill="#a6ecc6" fillStyle="solid" seed={9}>
        Next <Icon name="arrow-right" />
      </Button>
    ),
  },
  {
    name: "Beta",
    art: (
      <Badge shape="pill" fill="#c5b4ff" fillStyle="solid" seed={10}>
        Beta
      </Badge>
    ),
  },
  {
    name: "Reset",
    art: (
      <Button shape="rounded" fill="#ff9c98" fillStyle="solid" seed={11}>
        Reset <Icon name="reset" />
      </Button>
    ),
  },
  {
    name: "Green switch",
    art: <Switch defaultChecked fill="#a6ecc6" seed={12} />,
  },
  {
    name: "Heart",
    art: (
      <SketchIcon
        name="heart"
        size={60}
        fill="#ff8c95"
        fillStyle="solid"
        seed={13}
      />
    ),
  },
  {
    name: "Progress",
    art: <Progress value={68} fill="#7391ff" fillStyle="solid" seed={14} />,
  },
  {
    name: "Pie chart",
    art: (
      <PercentagePie
        value={75}
        labelPosition="inside"
        fill="#74dec0"
        trackColor="#ffda59"
        fillStyle="solid"
        strokeWidth={5}
        seed={15}
      />
    ),
  },
  {
    name: "Letter A",
    art: (
      <Glyph
        character="A"
        size={54}
        variant="filled"
        fill="#bdaaff"
        fillStyle="solid"
        seed={16}
      />
    ),
  },
];

export function ComponentPile() {
  const pile = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = pile.current!;
    const area = stage.parentElement!;
    const bodies = Array.from(stage.children, (element) => ({
      element: element as HTMLElement,
      x: 0,
      y: 0,
      speed: 0,
    }));
    type Body = (typeof bodies)[number];
    let held: Body | undefined;
    let frame = 0;
    let previous = 0;
    let scale = 1;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const options = { signal: events.signal };

    function move(body: Body, dx: number, dy: number) {
      body.x += dx / scale;
      body.y += dy / scale;
      body.element.style.translate = body.x + "px " + body.y + "px";
    }

    function drag(body: Body, dx: number, dy: number) {
      const box = body.element.getBoundingClientRect();
      const bounds = area.getBoundingClientRect();
      move(
        body,
        Math.max(
          bounds.left - box.left,
          Math.min(bounds.right - box.right, dx),
        ),
        Math.max(
          bounds.top - box.top,
          Math.min(bounds.bottom - box.bottom, dy),
        ),
      );
    }

    function fall(now: number) {
      const dt = Math.min((now - previous) / 1000, 0.032);
      previous = now;
      frame = 0;
      const floor = area.getBoundingClientRect().bottom - 2;
      // Resolve supports from the bottom up, allowing the tilted edges to overlap.
      const boxes = bodies
        .filter((body) => body !== held)
        .map((body) => ({ body, box: body.element.getBoundingClientRect() }))
        .sort((a, b) => b.box.bottom - a.box.bottom);
      const supports: DOMRect[] = [];
      for (const { body, box } of boxes) {
        let gap = floor - box.bottom;
        for (const other of supports) {
          const overlap =
            Math.min(box.right, other.right) - Math.max(box.left, other.left);
          if (overlap > Math.min(box.width, other.width) * 0.24) {
            gap = Math.min(gap, other.top + other.height * 0.23 - box.bottom);
          }
        }
        gap = Math.max(0, gap);
        body.speed += 1500 * dt;
        const step = reduced.matches ? gap : Math.min(gap, body.speed * dt);
        if (step === gap) body.speed = 0;
        if (step) move(body, 0, step);
        box.y += step;
        supports.push(box);
        if (body.speed && !frame) frame = requestAnimationFrame(fall);
      }
    }

    function settle() {
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(fall);
      }
    }

    for (const body of bodies) {
      const el = body.element;
      let startX = 0,
        startY = 0,
        x = 0,
        y = 0;
      el.addEventListener(
        "pointerdown",
        (event) => {
          if (held || event.button !== 0) return;
          held = body;
          body.speed = 0;
          startX = x = event.clientX;
          startY = y = event.clientY;
          el.setPointerCapture(event.pointerId);
          el.classList.add("held");
        },
        options,
      );
      el.addEventListener(
        "pointermove",
        (event) => {
          if (!el.hasPointerCapture(event.pointerId)) return;
          drag(body, event.clientX - x, event.clientY - y);
          x = event.clientX;
          y = event.clientY;
          settle();
        },
        options,
      );
      el.addEventListener(
        "lostpointercapture",
        () => {
          held = undefined;
          el.classList.remove("held");
          if (Math.hypot(x - startX, y - startY) < 4) drag(body, 0, -65);
          settle();
        },
        options,
      );
      el.addEventListener(
        "keydown",
        (event) => {
          if (
            held ||
            !["ArrowLeft", "ArrowRight", "ArrowUp", "Enter", " "].includes(
              event.key,
            )
          )
            return;
          event.preventDefault();
          const dx =
            event.key === "ArrowLeft"
              ? -30
              : event.key === "ArrowRight"
                ? 30
                : 0;
          drag(body, dx, -65);
          settle();
        },
        options,
      );
    }

    const resize = new ResizeObserver(() => {
      scale = stage.getBoundingClientRect().width / stage.offsetWidth;
      cancelAnimationFrame(frame);
      frame = 0;
      for (const body of bodies) {
        body.x = body.y = body.speed = 0;
        body.element.style.translate = "";
      }
    });
    resize.observe(area);
    return () => {
      resize.disconnect();
      events.abort();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pile-window">
      <div
        ref={pile}
        className="component-pile"
        role="group"
        aria-label="Drag or toss components"
      >
        {pieces.map(({ name, art }) => (
          <div
            key={name}
            role="button"
            tabIndex={0}
            aria-label={"Toss " + name}
            aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp"
          >
            <div inert>{art}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
