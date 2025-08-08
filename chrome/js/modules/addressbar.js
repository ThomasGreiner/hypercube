/* 
 * Copyright 2012-2015 Thomas Greiner <https://www.greinr.com>
 *
 * The contents of this file are subject to the Artistic License 2.0.
 * The full text can be found in the LICENSE.txt file and at
 * http://www.opensource.org/licenses/artistic-license-2.0
 */

import * as nav from "/lib/nav.js";
import { $, create } from "./dom.js";

const reURL = /^(([^:]+):(\/\/)?)?(([^\.]+\.)*)([^\/\?]+)(\/.*)?$/;

function getUrlFragment(types, value) {
  const element = create(null, "span");
  element.classList.add(...types);
  element.textContent = value;
  return element;
}

function handleAddressbarBlur() {
  $("#addressbar").classList.add("show");
  // TODO: revert to previous URL
}

function handleAddressbarClick() {
  $("#addressbar").classList.remove("show");
  $("#addressbar-input").select();
}

function handleAddressbarKey(event) {
  switch (event.key) {
    case "Enter": {
      nav.navigateTo($("#addressbar-input").value);
      $("#addressbar").classList.add("show");
      event.preventDefault();
      event.stopPropagation();
      break;
    }
  }
}

function handleLocationChange(url) {
  const input = $("#addressbar-input");
  input.value = url;
  if (!input.value) {
    // TODO: revert to previous URL
  }
  
  // parse URL
  // TODO: instead use new URL()
  let urlParts = input.value.match(reURL);
  urlParts = {
    protocol: urlParts[2],
    subdomain: urlParts[5] && urlParts[4] && urlParts[4].slice(0, -urlParts[5].length) || undefined,
    domain: urlParts[5] && urlParts[5] + urlParts[6] || urlParts[6],
    querystring: urlParts[7]
  };
  
  // format URL
  const addressbar = $("#addressbar-box");
  addressbar.innerHTML = "";
  
  switch (urlParts.protocol) {
    case "hypercube":
    case "about": {
      addressbar.append(
        getUrlFragment(["protocol", "special"], "Hypercube"),
        getUrlFragment(["domain"], urlParts.domain)
      );
      break;
    }
    default: {
      const formattedUrlParts = Object.entries(urlParts)
        .filter(([type, urlPart]) => !!urlPart)
        .map(([type, urlPart]) => getUrlFragment([type], urlPart));
      addressbar.append(...formattedUrlParts);
    }
  }
}

export function start() {
  $("#addressbar-box").addEventListener("click", handleAddressbarClick);
  $("#addressbar-input").addEventListener("keyup", handleAddressbarKey);
  $("#addressbar-input").addEventListener("blur", handleAddressbarBlur);
  nav.on("locationchange", handleLocationChange);
}
