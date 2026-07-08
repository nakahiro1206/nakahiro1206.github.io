// devicon icons hardcode short gradient/def ids (e.g. "a", "b") that collide
// once multiple icons are inlined on the same page - `url(#a)` then resolves
// to whichever "a" appears first in the document, not necessarily the icon's
// own gradient. Rewriting every inlined icon's ids to be unique fixes it.
let counter = 0;

const REF_ATTRS = ["fill", "stroke", "filter", "mask", "clip-path"];

export const dedupeSvgIds = (container: HTMLElement) => {
  container.querySelectorAll("svg").forEach((svg) => {
    const idEls = svg.querySelectorAll("[id]");
    if (idEls.length === 0) return;

    const suffix = `-dvi${counter++}`;
    const renamed = new Map<string, string>();

    idEls.forEach((el) => {
      const oldId = el.getAttribute("id");
      if (!oldId) return;
      const newId = `${oldId}${suffix}`;
      renamed.set(oldId, newId);
      el.setAttribute("id", newId);
    });

    renamed.forEach((newId, oldId) => {
      REF_ATTRS.forEach((attr) => {
        svg.querySelectorAll(`[${attr}="url(#${oldId})"]`).forEach((el) => {
          el.setAttribute(attr, `url(#${newId})`);
        });
      });
      svg.querySelectorAll(`[href="#${oldId}"]`).forEach((el) => {
        el.setAttribute("href", `#${newId}`);
      });
    });
  });
};
