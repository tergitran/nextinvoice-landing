import type { Screenshot } from "./features/types";
import sizes from "./screens.json";

export type ScreenName = keyof typeof sizes;

/** Product screenshot captured by scripts/capture-screens.mjs; sizes come from screens.json. */
export function shot(name: ScreenName, alt: string): Screenshot {
  const { width, height, version } = sizes[name];
  return { src: `/screens/${name}.webp?v=${version}`, alt, width, height };
}
