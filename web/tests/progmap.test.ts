import { describe, expect, it } from "vitest";

import { GLOBAL_RANGES } from "../src/core/globals";
import { PRG_MAP_RANGES, prgMapParam, prgMapSlot, programFromRaw, rawFromProgram } from "../src/core/progmap";
import { SWITCH_FIRST } from "../src/core/switches";

describe("program map", () => {
  it("covers the 200 user presets between the system settings and the switches", () => {
    expect(prgMapParam(0)).toBe(26);
    expect(prgMapParam(199)).toBe(SWITCH_FIRST - 1);
    expect(prgMapSlot(5, 26)).toBe(0);
    expect(prgMapSlot(5, 225)).toBe(199);
    expect(prgMapSlot(5, 25)).toBeNull();
    expect(prgMapSlot(5, 226)).toBeNull();
    expect(prgMapSlot(1, 30)).toBeNull();
  });

  it("is read completely, in parts", () => {
    const params = PRG_MAP_RANGES.flatMap(([, first, count]) => Array.from({ length: count }, (_, i) => first + i));
    expect(params).toEqual(Array.from({ length: 200 }, (_, i) => 26 + i));
    for (const r of PRG_MAP_RANGES) expect(GLOBAL_RANGES).toContainEqual(r);
  });

  it("shows program changes 1-128 for raw values 0-127", () => {
    expect(programFromRaw(0)).toBe(1);
    expect(programFromRaw(127)).toBe(128);
    expect(rawFromProgram(6)).toBe(5);
    expect(rawFromProgram(0)).toBe(0);
    expect(rawFromProgram(500)).toBe(127);
  });
});
