import { describe, expect, it } from "vitest";
import { fisherYatesShuffle } from "./shuffle";

describe("fisherYatesShuffle", () => {
  it("keeps the same items without mutating the input", () => {
    const input = ["a", "b", "c", "d"];
    const output = fisherYatesShuffle(input, () => 0);

    expect(output).toHaveLength(input.length);
    expect(output).toEqual(expect.arrayContaining(input));
    expect(new Set(output).size).toBe(input.length);
    expect(output).not.toBe(input);
    expect(input).toEqual(["a", "b", "c", "d"]);
  });

  it("can produce a different order", () => {
    const output = fisherYatesShuffle([1, 2, 3, 4], () => 0);

    expect(output).toEqual([2, 3, 4, 1]);
  });
});
