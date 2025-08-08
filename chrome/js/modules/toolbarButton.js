/* 
 * Copyright 2012-2015 Thomas Greiner <https://www.greinr.com>
 *
 * The contents of this file are subject to the Artistic License 2.0.
 * The full text can be found in the LICENSE.txt file and at
 * http://www.opensource.org/licenses/artistic-license-2.0
 */

import { create } from "./dom.js";

export class ToolbarButton {
  constructor(parent, data) {
    const wrapper = create(parent, "div");
    wrapper.classList.add("element");
    wrapper.classList.add(data.type);
    
    if ("onclick" in data) {
      wrapper.addEventListener("click", data.onclick);
    }
    
    const icon = create(wrapper, "img");
    icon.src = data.image;
    //...
  }
}
