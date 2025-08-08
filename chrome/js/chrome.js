/* 
 * Copyright 2012-2015 Thomas Greiner <https://www.greinr.com>
 *
 * The contents of this file are subject to the Artistic License 2.0.
 * The full text can be found in the LICENSE.txt file and at
 * http://www.opensource.org/licenses/artistic-license-2.0
 */

const gui = require("nw.gui");

import { start as startDatabase } from "/lib/database.js";
import { start as startHistory } from "/lib/history.js";
import { start as startAddressbar } from "./modules/addressbar.js";
import { GET } from "./modules/dom.js";
import { start as startHeader } from "./modules/header.js";
import { start as startNavigation } from "./modules/navigation.js";
import { Tabbar, Toolbar } from "./modules/nodeList.js";
import { start as startRenderer } from "./modules/renderer.js";
import { start as startVisualizer } from "./modules/visualizer.js";

window.isDevMode = false;

async function bootstrap() {
  startDatabase(gui.App.dataPath);
  startHistory();
  
  GET("#close").addEventListener("click", function() {
    gui.Window.get().close();
  }, false);
  
  startRenderer();
  startVisualizer();
  
  // initialize necessary modules that are not being required by any module
  startAddressbar();
  startHeader();
  startNavigation();
  
  // old-style module loading
  Toolbar.start(GET("#toolbar"));
  Tabbar.start(GET("#tabs_list"), GET("#tabs_bg"));
}

void bootstrap();
