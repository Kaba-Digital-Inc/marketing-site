import { mountLabHero, mountLabTheme, mountLabTemplate, mountLabBuild, mountLabTakeHome } from "./lab";

export type SceneName = "labhero" | "theme" | "template" | "build" | "takehome";
export type Mount = (svg: SVGSVGElement, reduced: boolean, frozen?: number) => () => void;
export const scenes: Record<SceneName, Mount> = {
  labhero: mountLabHero,
  theme: mountLabTheme,
  template: mountLabTemplate,
  build: mountLabBuild,
  takehome: mountLabTakeHome,
};
export const sizes: Record<SceneName, [number, number]> = { labhero: [460, 420], theme: [420, 440], template: [420, 440], build: [420, 440], takehome: [420, 440] };
