import { useState } from "react";
import {
  Button,
  Checkbox,
  Switch,
  drawingStyles,
  type DrawingStyle,
  Card,
  SketchIcon,
} from "scribble-elements";
import { Icon } from "../../components/Icon";

const inks = ["#b79df2", "#ff9789", "#75d9ba", "#ffe364"];
const weeks = [
  [38, 65, 48, 82, 58, 96, 70],
  [61, 44, 82, 70, 92, 38, 54],
];

export function SketchBoard({
  drawingStyle,
  onStyleChange,
}: {
  drawingStyle: DrawingStyle;
  onStyleChange: (value: DrawingStyle) => void;
}) {
  const [tasks, setTasks] = useState([true, false, false]);
  const [week, setWeek] = useState(0);
  const [ink, setInk] = useState(0);
  const [grid, setGrid] = useState(true);
  const [likes, setLikes] = useState(0);
  const pen = {
    roughness: drawingStyle === "marker" ? 0.85 : undefined,
    stroke: "#202338",
    strokeWidth: drawingStyle === "marker" ? 1.75 : undefined,
    seed: 73,
  };
  return (
    <section
      className="artboard"
      aria-label="Interactive component samples"
      data-grid={grid}
    >
      <div className="art-note">
        Try it out!
        <svg viewBox="0 0 90 44" aria-hidden="true">
          <path d="M3 3Q28 45 83 18M66 14l18 4-11 14" />
        </svg>
      </div>
      <label className="board-style">
        Drawing style
        <select
          value={drawingStyle}
          onChange={(event) =>
            onStyleChange(event.target.value as DrawingStyle)
          }
        >
          {(Object.keys(drawingStyles) as DrawingStyle[]).map((name) => (
            <option key={name} value={name}>
              {name === "none" ? "Default" : drawingStyles[name].label}
            </option>
          ))}
        </select>
      </label>
      <div className="samples">
        <Card
          {...pen}
          className="sample todo"
          fill="#fff09a"
          fillStyle="solid"
          shape="rounded"
        >
          <h3>Today's plan</h3>
          {["Sketch an idea", "Pick a color", "Ship it!"].map((task, i) => (
            <Checkbox
              {...pen}
              key={task}
              checked={tasks[i]}
              fill="#fffdf4"
              onChange={() => setTasks(tasks.map((v, j) => (i === j ? !v : v)))}
            >
              <span className={tasks[i] ? "done" : ""}>{task}</span>
            </Checkbox>
          ))}
        </Card>
        <Card
          {...pen}
          className="sample chart"
          fill="#fffefa"
          fillStyle="solid"
          shape="rounded"
        >
          <div className="chart-head">
            <h3>Activity</h3>
            <button onClick={() => setWeek(1 - week)}>
              {week ? "Last week" : "This week"}{" "}
              <Icon name="chevron-down" size={14} />
            </button>
          </div>
          <div className="bars">
            {weeks[week].map((height, i) => (
              <div key={i}>
                <Card
                  aria-label={height + " points"}
                  {...pen}
                  seed={i + 2}
                  fill={inks[(i + ink) % 4]}
                  fillStyle="hachure"
                  hachureGap={3}
                  fillWeight={2}
                  style={{ height: height + "%" }}
                />
                <span>{"MTWTFSS"[i]}</span>
              </div>
            ))}
          </div>
        </Card>
        <div className="sample controls-demo">
          <Card {...pen} fill="#fffefa" shape="rounded" fillStyle="solid">
            <div className="swatch-row">
              {inks.map((color, i) => (
                <button
                  key={color}
                  onClick={() => setInk(i)}
                  aria-pressed={ink === i}
                  aria-label={["Lilac", "Coral", "Mint", "Yellow"][i]}
                  style={{ background: color }}
                >
                  {ink === i && <Icon name="check" />}
                </button>
              ))}
            </div>
            <Switch
              {...pen}
              fill={inks[ink]}
              checked={grid}
              onChange={() => setGrid(!grid)}
            >
              Show grid
            </Switch>
          </Card>
          <Button
            {...pen}
            shape="rounded"
            fill="#ff9baf"
            fillStyle="solid"
            onClick={() => setLikes(likes + 1)}
          >
            <SketchIcon name="heart" size={22} fill="#ed425d" stroke="#222" />
            {likes ? "Liked " + likes : "Like this"}
          </Button>
        </div>
      </div>

      <svg className="sun" viewBox="0 0 110 110" aria-hidden="true">
        <path
          fill="#ffce39"
          d="M56 4L66 23 88 10 85 35 106 39 90 55 105 75 82 77 84 101 63 89 49 107 40 85 15 95 22 71 3 61 20 46 7 27 32 29 34 7 49 23Z"
        />
        <path d="M43 44l-1 8m22-9-1 8M36 60Q50 85 70 59" fill="none" />
      </svg>
    </section>
  );
}
