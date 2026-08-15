import { describe, expect, it, beforeEach } from "vitest";
import SelectForge from "../src/selectforge.js";

describe("SelectForge", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <select id="country">
        <option value="">Choose a country</option>
        <option value="us">United States</option>
        <option value="ca">Canada</option>
      </select>
    `;
  });

  it("initializes from a CSS selector", () => {
    const selectForge = new SelectForge("#country");

    expect(selectForge.selectEl).toBeInstanceOf(HTMLSelectElement);
    expect(selectForge.selectEl.id).toBe("country");
  });

  it("marks the select as initialized", () => {
    new SelectForge("#country");

    const select = document.querySelector("#country");

    expect(select.dataset.selectforge).toBe("true");
  });

  it("accepts an HTMLSelectElement directly", () => {
    const select = document.querySelector("#country");
    const selectForge = new SelectForge(select);

    expect(selectForge.selectEl).toBe(select);
  });

  it("throws when the element does not exist", () => {
    expect(() => {
      new SelectForge("#does-not-exist");
    }).toThrow("SelectForge: select element not found");
  });

  it("throws when the target is not a select element", () => {
    document.body.innerHTML = '<div id="country"></div>';

    expect(() => {
      new SelectForge("#country");
    }).toThrow("SelectForge: target must be a <select> element");
  });

  it("uses default options", () => {
    const selectForge = new SelectForge("#country");

    expect(selectForge.options.searchable).toBe(true);
  });

  it("allows default options to be overridden", () => {
    const selectForge = new SelectForge("#country", {
      searchable: false,
    });

    expect(selectForge.options.searchable).toBe(false);
  });

  it("cleans up when destroyed", () => {
    const selectForge = new SelectForge("#country");

    selectForge.destroy();

    expect(selectForge.selectEl.dataset.selectforge).toBeUndefined();
  });
});
