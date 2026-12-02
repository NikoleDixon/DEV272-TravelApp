import { categories, getCategoryLabel } from "../constants/categories";

describe("categories", () => {
  test("starts with an 'All' option that has no category types", () => {
    expect(categories[0].label).toBe("All");
    expect(categories[0].value).toBe("all");
    expect(categories[0].types).toEqual([]);
  });

  test("has Beaches, Nature and Cities filters", () => {
    const labels = categories.map((category) => category.label);

    expect(labels).toEqual(
      expect.arrayContaining(["All", "Beaches", "Nature", "Cities"]),
    );
  });

  test("every filter has a unique value", () => {
    const values = categories.map((category) => category.value);

    expect(new Set(values).size).toBe(values.length);
  });
});

describe("getCategoryLabel", () => {
  test.each([
    ["beach", "Beaches"],
    ["mountains", "Nature"],
    ["adventure", "Nature"],
    ["city", "Cities"],
    ["history", "Cities"],
  ])("maps '%s' to '%s'", (category, expectedLabel) => {
    expect(getCategoryLabel(category)).toBe(expectedLabel);
  });

  test("returns a label (does not throw) for an unknown category", () => {
    // The Explore screen fell back to "Cities". Update this expectation
    // if getCategoryLabel uses a different fallback.
    const label = getCategoryLabel("something-unknown");

    expect(typeof label).toBe("string");
    expect(label.length).toBeGreaterThan(0);
  });
});
