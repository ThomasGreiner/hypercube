export function GET(selector) {
  return document.querySelector(selector);
}

export function create(parent, type) {
  var element = document.createElement(type);
  parent.appendChild(element);
  return element;
}
