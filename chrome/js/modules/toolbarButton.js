/* 
 * Copyright 2012-2015 Thomas Greiner <https://www.greinr.com>
 *
 * The contents of this file are subject to the Artistic License 2.0.
 * The full text can be found in the LICENSE.txt file and at
 * http://www.opensource.org/licenses/artistic-license-2.0
 */

import { create } from "./dom.js";

export var ToolbarButton = (function(html, data) {
  var _div = create(html, "div");
  _div.classList.add("element");
  _div.classList.add(data.type);
  
  if ("onclick" in data) {
    _div.addEventListener("click", data.onclick, false);
  }
  
  var _icon = create(_div, "img");
  _icon.src = data.image;
  //...
});
