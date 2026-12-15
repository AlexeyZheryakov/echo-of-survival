// @ts-nocheck — extracted from remasterGame (rewrite)
import { circlesOverlap, clamp, distance } from "@shared/math";

class XPOrb {
  constructor(x, y, value) {
    this.x = x;
    this.y = y;
    this.radius = 8;
    this.value = value;
  }
}


export { XPOrb };
