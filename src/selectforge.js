export default class SelectForge {
  constructor(element, options = {}) {
    this.selectEl = typeof element === "string" ? document.querySelector(element) : element;

    if (!this.selectEl) {
      throw new Error("SelectForge: select element not found");
    }

    if (!(this.selectEl instanceof HTMLSelectElement)) {
      throw new TypeError("SelectForge: target must be a <select> element");
    }

    this.options = {
      searchable: true,
      ...options,
    };

    this.init();
  }

  init() {
    this.selectEl.dataset.selectforge = "true";
  }

  destroy() {
    delete this.selectEl.dataset.selectforge;
  }
}
