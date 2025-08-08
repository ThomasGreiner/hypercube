/* 
 * Copyright 2012-2015 Thomas Greiner <https://www.greinr.com>
 *
 * The contents of this file are subject to the Artistic License 2.0.
 * The full text can be found in the LICENSE.txt file and at
 * http://www.opensource.org/licenses/artistic-license-2.0
 */

const gui = require("nw.gui");

import * as nav from "/lib/nav.js";
import * as backgroundCreator from "./backgroundCreator.js";
import { $ } from "./dom.js";

function setMaximized(maximized) {
  document.body.classList.toggle("maximized", maximized);
}

export function start() {
  backgroundCreator.create($("#header_bg"), 0, 46, 46, true, true);
  
  const win = gui.Window.get();
  win.on("enter-fullscreen", () => setMaximized(true));
  win.on("leave-fullscreen", () => setMaximized(false));
  win.on("maximize", () => setMaximized(true));
  win.on("restore", () => setMaximized(false));
  
  // initialize progress bar
  let done = 0;
  let todo = 0;
  
  // TODO: event not received while web content is focused
  document.body.addEventListener("keyup", (event) => {
    switch (event.key) {
      case "F11": {
        if (!document.fullscreen) {
          document.body.requestFullscreen();
        } else {
          document.exitFullscreen();
        }
        break;
      }
    }
  });
  
  nav.on("pageloadstart", function() {
    done = 0;
    todo = 0;
    $("#loadprogress").value = 0;
  });
  
  nav.on("pageloadend", function() {
    $("#loadprogress").value = 0;
  });
}
