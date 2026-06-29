import { beforeEach, describe, expect, it, vi } from "vitest";
import { merge } from "../src/merge";

describe("merge", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("merges three collections into one ascending array", () => {
    expect(merge([9, 7, 5, 3, 1], [0, 2, 4], [6, 8, 10])).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
  });

  it("returns an empty array when all inputs are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("handles cases where only the descending collection has values", () => {
    expect(merge([5, 4, 1], [], [])).toEqual([1, 4, 5]);
  });

  it("handles cases where only ascending collections have values", () => {
    expect(merge([], [1, 3, 5], [2, 4, 6])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("preserves duplicate values", () => {
    expect(merge([7, 5, 5, 2], [1, 5, 8], [0, 2, 2, 9])).toEqual([
      0, 1, 2, 2, 2, 5, 5, 5, 7, 8, 9,
    ]);
  });

  it("handles negative numbers and zero", () => {
    expect(merge([3, 0, -2], [-5, -1, 4], [-3, 2])).toEqual([
      -5, -3, -2, -1, 0, 2, 3, 4,
    ]);
  });

  it("does not mutate the input arrays", () => {
    const collection1 = [9, 4, 1];
    const collection2 = [2, 6];
    const collection3 = [3, 7];

    merge(collection1, collection2, collection3);

    expect(collection1).toEqual([9, 4, 1]);
    expect(collection2).toEqual([2, 6]);
    expect(collection3).toEqual([3, 7]);
  });

  it("does not use Array.prototype.sort", () => {
    const sortSpy = vi
      .spyOn(Array.prototype, "sort")
      .mockImplementation(() => {
        throw new Error("Array.prototype.sort is not allowed");
      });

    expect(() => merge([10, 8, 6], [1, 3, 5], [2, 4, 7])).not.toThrow();
    expect(sortSpy).not.toHaveBeenCalled();
  });
});
