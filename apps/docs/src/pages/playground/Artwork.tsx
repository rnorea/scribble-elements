import rough from "roughjs";
import type { Drawable } from "roughjs/bin/core";
const pen = rough.generator();
const ink = { seed: 31, stroke: "#282923", strokeWidth: 1.6, roughness: 1.1 };
function lines(points: [number,number][], seed = 31) {
  return pen.linearPath(points, { ...ink, seed });
}
function Paths({ shapes }: { shapes: Drawable[] }) {
  return shapes.flatMap(shape => pen.toPaths(shape)).map((p,i) => <path key={i} {...p} strokeLinecap="round" strokeLinejoin="round" />);
}
export function Logomark() {
  return <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
    <rect x="1" y="1" width="34" height="34" rx="8" fill="#282923"/>
    <path d="m8 21 10-13-5 16 13-15-7 18 9-11" stroke="#d8ef89" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>;
}
const pencil = [
  pen.polygon([[42,54],[136,54],[136,70],[42,70],[20,62]],{...ink,fill:"#f3e4ba",fillStyle:"solid"}),
  pen.rectangle(46,54,82,16,{...ink,fill:"#d8ef89",fillStyle:"solid"}),
  pen.rectangle(126,54,10,16,{...ink,fill:"#f9f8f2",fillStyle:"solid"}),
  pen.path("M136 54 L146 54 Q152 55 152 62 Q152 69 146 70 L136 70 Z",{...ink,fill:"#bea9d9",fillStyle:"solid"}),
  pen.polygon([[20,62],[29,59],[29,65]],{...ink,fill:"#282923",fillStyle:"solid"}),
  lines([[47,59],[124,59]]),lines([[47,66],[124,66]]),lines([[130,55],[130,68]])
];
export function PencilArt() {
  return <svg className="pencil-art" viewBox="0 0 225 115" aria-hidden="true">
    <g transform="translate(45 -2) rotate(-21 90 62)"><Paths shapes={pencil}/></g>
    <Paths shapes={[pen.path("M71 87 C26 82 20 96 50 99 S110 107 77 109",{...ink,roughness:1.6}),
      lines([[37,29],[39,21],[42,28],[49,30],[42,32],[39,39],[37,33],[30,31],[37,29]]),
      lines([[186,63],[189,56],[191,63],[197,65],[191,68],[189,75],[186,68],[180,65],[186,63]])]}/>
  </svg>;
}
export function HintArrow() {
  return <svg width="48" height="35" viewBox="0 0 48 35" aria-hidden="true"><Paths shapes={[
    pen.path("M45 30 Q19 31 9 5 M9 5 L9 16 M9 5 L21 10",{...ink,strokeWidth:1.2})
  ]}/></svg>;
}
