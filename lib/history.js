/* 
 * Copyright 2012-2015 Thomas Greiner <https://www.greinr.com>
 *
 * The contents of this file are subject to the Artistic License 2.0.
 * The full text can be found in the LICENSE.txt file and at
 * http://www.opensource.org/licenses/artistic-license-2.0
 */

import * as nav from "./nav.js";

var history = ["hypercube://start"];

export const length = history.length;

export function back() {
  if (history.length == 1)
    return;

  history.pop();
  nav.navigateTo(history.pop());
}

export function start() {
  nav.on("locationchange", function(url) {
    history.push(url);
    nav.emit("historychange");
  });
}
