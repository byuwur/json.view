/*
 * File: pkg/classic.d.mts
 * Desc: Declares the classic script API for TypeScript consumers.
 * Deps: ./index.mjs.
 * Copyright (c) 2026 Andrés Trujillo [Mateus] @byUwUr
 */

import type { byJSONviewer as initialize } from "./index.mjs";

declare global {
  var byJSONviewer: typeof initialize;
}
