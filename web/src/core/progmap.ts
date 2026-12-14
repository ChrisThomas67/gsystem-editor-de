/**
 * MIDI program map (Edit › Menu › MIDI › Prg. Map on the unit): for each of the 200 user presets,
 * the program change (1-128) the G-System sends on MIDI out when that preset is recalled. The
 * unit uses it only while "Prg. Change Out" is set to "On Map"; it then sends the program change
 * alone, without Bank Select, and nothing for factory presets (manual, MIDI menu).
 *
 * Block 5 parameters 26-225 hold the map, one per user preset in slot order (00-1 at 26),
 * between the system settings (3-25) and the footswitches (226-243). The raw value is taken
 * to be the program change number counted from 0 (0 = program change 1), as MIDI sends it.
 */

import { USER_SLOTS } from "./sysex";

export const PRG_MAP_BLOCK = 5;
export const PRG_MAP_FIRST = 26;
export const PRG_MAP_COUNT = USER_SLOTS;
/** Read in parts: the unit answers a request with consecutive parameters. */
export const PRG_MAP_READ_SIZE = 50;

/** The map's parameter for a user slot (0-199). */
export const prgMapParam = (slot: number) => PRG_MAP_FIRST + slot;

/** The user slot of a map parameter, else null. */
export function prgMapSlot(block: number, param: number): number | null {
  if (block !== PRG_MAP_BLOCK || param < PRG_MAP_FIRST || param >= PRG_MAP_FIRST + PRG_MAP_COUNT) return null;
  return param - PRG_MAP_FIRST;
}

/** Program change as shown on the unit (1-128) for a raw value. */
export const programFromRaw = (raw: number) => (raw & 0x7f) + 1;

/** Raw value for a program change 1-128 (clamped). */
export const rawFromProgram = (program: number) => Math.max(1, Math.min(128, Math.round(program))) - 1;

/** [block, first, count] ranges that read the whole map. */
export const PRG_MAP_RANGES: [number, number, number][] = Array.from(
  { length: Math.ceil(PRG_MAP_COUNT / PRG_MAP_READ_SIZE) },
  (_, i) => [PRG_MAP_BLOCK, PRG_MAP_FIRST + i * PRG_MAP_READ_SIZE, Math.min(PRG_MAP_READ_SIZE, PRG_MAP_COUNT - i * PRG_MAP_READ_SIZE)],
);
