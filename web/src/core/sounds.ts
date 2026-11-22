/**
 * Sound templates: ready-made settings for well-known clean guitar sounds.
 *
 * A template is applied to a copy of one of the unit's own presets (so routing, levels and the
 * layout stay valid): every block, loop and modifier is first switched off (see empty.ts), then the
 * template's blocks are set. Values are starting points to adjust by ear; the G-System has no amp
 * or drive, so the amp's clean channel does the rest.
 */

import { emptyPreset } from "./empty";
import { block, readField, writeField } from "./params";
import { NAME_LEN, type Preset } from "./sysex";
import { bpmToMs, writeTempoMs } from "./tempo";
import { tr } from "../i18n";

type Value = number | string;
interface BlockSetting {
  type?: string;
  /** Parameter name → raw value (in the parameter's own unit) or the label of a list value. */
  set: Record<string, Value>;
}
export interface SoundTemplate {
  name: string;
  /** Short description, shown when picking. */
  note: string;
  bpm?: number;
  blocks: Partial<Record<"comp" | "filter" | "mod" | "pitch" | "reverb" | "gate" | "delay" | "eq", BlockSetting>>;
}

/** Index of a frequency in the sixth-octave scale from 20 Hz. */
const hz = (f: number) => Math.round(6 * Math.log2(f / 20));
/** Index of a modulation speed in the 1/24-octave scale from 0.05 Hz. */
const lfo = (f: number) => Math.round(24 * Math.log2(f / 0.05));

export const SOUNDS: readonly SoundTemplate[] = [
  {
    name: "PurpleRain Clean",
    note: tr`Clean, lush slow chorus, short delay, big hall`,
    blocks: {
      comp: { type: "Advanced", set: { Comp: "On", Thres: -22, Ratio: "2.5:1", Attack: "20 ms", Releas: "300 ms", Gain: 3 } },
      mod: { type: "Classic Chorus", set: { Enable: "On", Speed: lfo(0.6), Tempo: "Ignore", Depth: 65, HiCut: hz(6000), Mix: 50, OutLev: 0 } },
      delay: { type: "Single Delay", set: { Enable: "On", Delay: 380, Tempo: "Ignore", Fb: 15, Fbhcut: hz(2500), Fblcut: hz(100), Mix: 12, OutLev: 0 } },
      reverb: { type: "Hall", set: { Enable: "On", Decay: 26, PreDly: 20, Size: "Large", "Hi Col": "Warm", "Lo Col": "Real", Mix: 30, OutLev: 0 } },
    },
  },
  {
    name: "With or Without You",
    note: tr`Dotted-eighth delay at 110 BPM, sustain, long hall`,
    bpm: 110,
    blocks: {
      comp: { type: "Advanced", set: { Comp: "On", Thres: -26, Ratio: "4.0:1", Attack: "30 ms", Releas: "500 ms", Gain: 5 } },
      delay: { type: "Single Delay", set: { Enable: "On", Tempo: "1/8D", Fb: 38, Fbhcut: hz(2200), Fblcut: hz(160), Mix: 40, OutLev: 0 } },
      reverb: { type: "Hall", set: { Enable: "On", Decay: 42, PreDly: 30, Size: "Huge", "Hi Col": "Clear", "Lo Col": "Light", Mix: 35, OutLev: 0 } },
    },
  },
  {
    name: "RebelYell Clean",
    note: tr`Bright chorus, eighth-note ping-pong at 168 BPM, plate`,
    bpm: 168,
    blocks: {
      comp: { type: "Advanced", set: { Comp: "On", Thres: -20, Ratio: "3.2:1", Attack: "10 ms", Releas: "200 ms", Gain: 3 } },
      mod: { type: "Classic Chorus", set: { Enable: "On", Speed: lfo(1.0), Tempo: "Ignore", Depth: 40, HiCut: hz(8000), Mix: 40, OutLev: 0 } },
      delay: { type: "Ping Pong", set: { Enable: "On", Tempo: "1/8", Fb: 25, Fbhcut: hz(3000), Fblcut: hz(120), Width: 100, Mix: 25, OutLev: 0 } },
      reverb: { type: "Plate", set: { Enable: "On", Decay: 18, PreDly: 10, Size: "Medium", "Hi Col": "Bright", "Lo Col": "Light", Mix: 20, OutLev: 0 } },
    },
  },
  {
    name: "Don't You Forget",
    note: tr`Chorus, dotted-eighth ping-pong at 111 BPM, hall`,
    bpm: 111,
    blocks: {
      comp: { type: "Advanced", set: { Comp: "On", Thres: -22, Ratio: "2.5:1", Attack: "20 ms", Releas: "300 ms", Gain: 3 } },
      mod: { type: "Classic Chorus", set: { Enable: "On", Speed: lfo(0.8), Tempo: "Ignore", Depth: 50, HiCut: hz(7000), Mix: 45, OutLev: 0 } },
      delay: { type: "Ping Pong", set: { Enable: "On", Tempo: "1/8D", Fb: 30, Fbhcut: hz(2800), Fblcut: hz(120), Width: 100, Mix: 30, OutLev: 0 } },
      reverb: { type: "Hall", set: { Enable: "On", Decay: 22, PreDly: 20, Size: "Large", "Hi Col": "Real", "Lo Col": "Light", Mix: 25, OutLev: 0 } },
    },
  },
];

/** The template applied to a copy of `base`, for the given user slot. */
export function buildSound(sound: SoundTemplate, base: Preset, slot: number): Preset {
  let data = emptyPreset(base, slot).data;
  for (const [key, setting] of Object.entries(sound.blocks)) {
    if (!setting) continue;
    const blk = block(key);
    if (setting.type !== undefined) {
      const type = blk.types.findIndex((t) => t.name === setting.type);
      if (type < 0) throw new Error(`${sound.name}: no type ${setting.type} in ${blk.label}`);
      data = writeField(data, blk.firstField, type);
    }
    const fields = blk.fields(data);
    for (const [name, value] of Object.entries(setting.set)) {
      const found = fields.find(([, p]) => p.name === name);
      if (!found) throw new Error(`${sound.name}: no parameter ${name} in ${blk.label}`);
      const [field, param] = found;
      let raw: number;
      if (typeof value === "string") {
        const i = param.choices.indexOf(value);
        if (i < 0) throw new Error(`${sound.name}: ${name} has no value ${value}`);
        raw = i + param.choicesBase;
      } else raw = value;
      data = writeField(data, field, Math.max(param.lo, Math.min(param.hi, raw)));
    }
  }
  // The tempo sets the tap times; delays and speeds on a note value follow it.
  if (sound.bpm) data = writeTempoMs(data, bpmToMs(sound.bpm));
  return base.withData(data).withName(sound.name.slice(0, NAME_LEN)).withNumber(emptyPreset(base, slot).number);
}

/** For tests: a block's value by parameter name. */
export function soundValue(p: Preset, key: string, name: string): number | undefined {
  const found = block(key).fields(p.data).find(([, prm]) => prm.name === name);
  return found ? readField(p.data, found[0]) : undefined;
}
