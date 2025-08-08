export const $ = (selector, parent) => document.querySelector(selector);

export function create(parent, type) {
  const element = document.createElement(type);
  if (parent) {
    parent.appendChild(element);
  }
  return element;
}
