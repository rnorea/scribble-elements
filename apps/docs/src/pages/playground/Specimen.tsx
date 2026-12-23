import { useState } from "react";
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
  type DrawingStyle,
  type SketchIconName,
} from "scribble-elements";
import type { Kind } from "../catalog";
import {
  chartData,
  content,
  listItems,
  radioOptions,
  sampleImage,
  sampleListTitle,
  tabItems,
} from "./sampleData";
import { getContainerEdges, sketchProps, type Settings } from "./settings";

type SpecimenProps = { kind: Kind; settings: Settings; onPress: () => void };

export function ComponentPreview({
  theme,
  ...props
}: SpecimenProps & { theme: DrawingStyle }) {
  return (
    <SketchProvider theme={theme}>
      <Specimen {...props} />
    </SketchProvider>
  );
}

function Specimen({ kind, settings: s, onPress }: SpecimenProps) {
  const props = sketchProps(kind, s);
  const {
    listOrientation,
    tabOrientation,
    selectedTabStyle,
    unselectedTabStyle,
    hideMarker,
    orderedMarker,
    unorderedMarker,
    progress,
    labelPosition,
    glyphText,
    glyphSize,
    glyphVariant,
    glyphFillWidth,
    iconName,
    iconAnimated,
    iconNonScalingStroke,
    timePicker,
    hour12,
  } = s;
  const [activeIcon, setActiveIcon] = useState<SketchIconName | null>(null);
  const iconActive = activeIcon === iconName;
  const label = labelPosition === "inside" ? undefined : labelPosition;
  switch (kind) {
    case "Tabs":
      return (
        <Tabs
          {...props}
          label="Drawing steps"
          items={tabItems}
          orientation={tabOrientation}
          selectedStyle={{ variant: selectedTabStyle }}
          unselectedStyle={{ variant: unselectedTabStyle }}
        />
      );
    case "OrderedList":
    case "UnorderedList":
    case "ListItem": {
      const sampleListItems = listItems.map((item, index) => (
        <ListItem
          key={item}
          hideMarker={kind === "ListItem" && index === 1 && hideMarker}
        >
          {item}
        </ListItem>
      ));

      return kind === "UnorderedList" ? (
        <UnorderedList
          orientation={listOrientation}
          markerVariant={unorderedMarker}
          hideMarker={hideMarker}
          listTitle={
            unorderedMarker === "timeline" ? sampleListTitle : undefined
          }
        >
          {sampleListItems}
        </UnorderedList>
      ) : (
        <OrderedList
          orientation={listOrientation}
          markerVariant={orderedMarker}
          listTitle={kind === "OrderedList" ? sampleListTitle : undefined}
          hideMarker={kind === "OrderedList" && hideMarker}
        >
          {sampleListItems}
        </OrderedList>
      );
    }
    case "Button":
      return (
        <Button {...props} onClick={onPress}>
          Push me <span aria-hidden="true">→</span>
        </Button>
      );
    case "Checkbox":
      return (
        <Checkbox {...props} labelPosition={label} defaultChecked>
          {content.Checkbox}
        </Checkbox>
      );
    case "Card":
      return <Card {...props}>{content.Card}</Card>;
    case "Container":
      return (
        <Container {...props} edges={getContainerEdges(s)}>
          {content.Container}
        </Container>
      );
    case "TextField":
      return (
        <TextField
          {...props}
          label="Sketch title"
          labelPosition={label}
          placeholder="Untitled"
        />
      );
    case "TextArea":
      return (
        <TextArea
          {...props}
          label="Notes"
          labelPosition={label}
          placeholder="Write an idea…"
        />
      );
    case "Select":
      return (
        <Select
          {...props}
          label="Tool"
          labelPosition={label}
          defaultValue="pen"
        >
          {radioOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      );
    case "RadioGroup":
      return (
        <RadioGroup
          {...props}
          legend="Tool"
          labelPosition={label}
          defaultValue="pen"
          options={radioOptions}
        />
      );
    case "Badge":
      return <Badge {...props}>{content.Badge}</Badge>;
    case "Alert":
      return <Alert {...props}>{content.Alert}</Alert>;
    case "Divider":
      return <Divider {...props} />;
    case "DateInput":
      return <DateInput {...props} label="Date" labelPosition={label} />;
    case "TimeInput":
      return (
        <TimeInput
          {...props}
          label="Time"
          labelPosition={label}
          picker={timePicker}
          hour12={hour12}
        />
      );
    case "Switch":
      return (
        <Switch {...props} labelPosition={label} defaultChecked>
          {content.Switch}
        </Switch>
      );
    case "Progress":
      return (
        <Progress {...props} aria-label="Sketch progress" value={progress} />
      );
    case "PieChart":
      return (
        <PieChart {...props} data={chartData} labelPosition={labelPosition} />
      );
    case "PercentagePie":
      return (
        <PercentagePie
          {...props}
          value={progress}
          labelPosition={labelPosition}
        />
      );
    case "BarChart":
      return <BarChart {...props} data={chartData} />;
    case "LineChart":
      return <LineChart {...props} data={chartData} />;
    case "Image":
      return <Image {...props} {...sampleImage} />;
    case "SketchIcon":
      return (
        <Button
          aria-label={
            iconName === "play"
              ? iconActive
                ? "Pause"
                : "Play"
              : iconName === "heart"
                ? "Favorite"
                : iconName === "menu"
                  ? iconActive
                    ? "Close menu"
                    : "Open menu"
                  : "Toggle " + iconName
          }
          aria-pressed={iconActive}
          fillStyle="outline"
          onClick={() => setActiveIcon(iconActive ? null : iconName)}
        >
          <SketchIcon
            {...props}
            name={iconName}
            size={glyphSize}
            active={iconActive}
            animated={iconAnimated}
            nonScalingStroke={iconNonScalingStroke}
            variant={glyphVariant}
            fillWidth={glyphFillWidth}
          />
        </Button>
      );
    case "Glyph":
      return (
        <Glyph
          {...props}
          character={glyphText}
          size={glyphSize}
          variant={glyphVariant}
          fillWidth={glyphFillWidth}
        />
      );
    case "GlyphText":
      return (
        <GlyphText
          {...props}
          text={glyphText}
          height={glyphSize}
          variant={glyphVariant}
          fillWidth={glyphFillWidth}
        />
      );
  }
}
