import type { byJSONviewer as initialize } from "./index.mjs";

declare global {
  var byJSONviewer: typeof initialize;
}
