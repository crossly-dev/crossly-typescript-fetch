import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialEmoteResponseView {
  slot: GetSpatialEmoteResponseViewSlotEnum;
  label: string;
  /**
   * A pack emote not yet earned.
   */
  locked: boolean;
  /**
   * What unlocks it, in a sentence (the quest's goal).
   */
  unlockHint?: string | null;
  /**
   * A moment slot with at least one earned and unplayed: the glowing dot.
   */
  ready: boolean;
  /**
   * How many of this moment are waiting.
   */
  readyCount: number;
}

export enum GetSpatialEmoteResponseViewSlotEnum {
  Phone = 'phone',
  Spin = 'spin',
  Wave = 'wave',
  Point = 'point',
  Clap = 'clap',
  Cheer = 'cheer',
  Hype = 'hype',
  Shrug = 'shrug',
  Nod = 'nod',
  Sit = 'sit',
  Lean = 'lean',
  Reach = 'reach',
  Dance = 'dance',
  Bow = 'bow',
  Thumbs = 'thumbs',
  Loupe = 'loupe',
  BoxSpin = 'box_spin',
  Flex = 'flex',
  Hug = 'hug',
  HighFive = 'high_five',
  Handshake = 'handshake',
  Facepalm = 'facepalm',
  Think = 'think',
  Laugh = 'laugh',
  Sigh = 'sigh',
  No = 'no',
  FistPump = 'fist_pump',
  Victory = 'victory',
  Yawn = 'yawn',
  Salute = 'salute',
  BigWave = 'big_wave',
  Beckon = 'beckon',
  Shush = 'shush',
  Kiss = 'kiss',
  Peace = 'peace',
  Heart = 'heart',
  Sway = 'sway',
  Vibe = 'vibe',
  AirGuitar = 'air_guitar',
  Robot = 'robot',
  Disco = 'disco',
  Gavel = 'gavel',
  Haggle = 'haggle',
  ArmsCrossed = 'arms_crossed',
  HandsOnHips = 'hands_on_hips',
  Kneel = 'kneel',
  FistBump = 'fist_bump',
  DanceOff = 'dance_off',
  Showoff = 'showoff',
  Momenthandshake = 'moment:handshake',
  Momentunbox = 'moment:unbox',
  MomentslabFlip = 'moment:slab_flip'
}

export function GetSpatialEmoteResponseViewFromJSON(json: any): GetSpatialEmoteResponseView {
  return GetSpatialEmoteResponseViewFromJSONTyped(json, false);
}

export function GetSpatialEmoteResponseViewFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmoteResponseView {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slot': json['slot'],
    'label': json['label'],
    'locked': json['locked'],
    'unlockHint': !exists(json, 'unlockHint') ? undefined : json['unlockHint'],
    'ready': json['ready'],
    'readyCount': json['readyCount'],
  };
}

export function GetSpatialEmoteResponseViewToJSON(value?: GetSpatialEmoteResponseView | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slot': value.slot,
    'label': value.label,
    'locked': value.locked,
    'unlockHint': value.unlockHint,
    'ready': value.ready,
    'readyCount': value.readyCount,
  };
}

