/* 
 * Copyright 2012-2015 Thomas Greiner <https://www.greinr.com>
 *
 * The contents of this file are subject to the Artistic License 2.0.
 * The full text can be found in the LICENSE.txt file and at
 * http://www.opensource.org/licenses/artistic-license-2.0
 */

var gui = require("nw.gui");

import * as database from "/lib/database.js";
import { GET } from "./modules/dom.js";

window.isDevMode = false;

(async function() {
  database.init(gui.App.dataPath);
  
  GET("#close").addEventListener("click", function() {
    gui.Window.get().close();
  }, false);
  
  // initialize necessary modules that are not being required by any module
  await Promise.all([
    import("./modules/addressbar.js"),
    import("./modules/header.js"),
    import("./modules/navigation.js")
  ]);
  
  // old-style module loading
  const { Tabbar, Toolbar } = await import("./modules/nodeList.js");
  Toolbar.init(GET("#toolbar"));
  Tabbar.init(GET("#tabs_list"), GET("#tabs_bg"));
})();

