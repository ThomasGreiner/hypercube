/* 
 * Copyright 2012-2015 Thomas Greiner <https://www.greinr.com>
 *
 * The contents of this file are subject to the Artistic License 2.0.
 * The full text can be found in the LICENSE.txt file and at
 * http://www.opensource.org/licenses/artistic-license-2.0
 */

var EventEmitter = require("events").EventEmitter;

/**
 * 1 pageloadstart: page starts loading
 * 2 frameloadstart: frame starts loading
 * 3 frameloadend: frame loaded
 * 3a frameloadsuccess: frame successfully loaded
 * 3b frameloadabort: frame loading aborted
 * 4 pageloadend: page loaded
 */
var emitter = new EventEmitter();

export function emit(...args) {
  return emitter.emit(...args);
}

export function navigateTo(url) {
  emitter.emit("locationchange", url);
}

export function on(...args) {
  return emitter.on(...args);
}
