export enum UpdateWorldEmoteWheelResponseDataWheelItem {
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

export function UpdateWorldEmoteWheelResponseDataWheelItemFromJSON(json: any): UpdateWorldEmoteWheelResponseDataWheelItem {
  return UpdateWorldEmoteWheelResponseDataWheelItemFromJSONTyped(json, false);
}

export function UpdateWorldEmoteWheelResponseDataWheelItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldEmoteWheelResponseDataWheelItem {
  return json as UpdateWorldEmoteWheelResponseDataWheelItem;
}

export function UpdateWorldEmoteWheelResponseDataWheelItemToJSON(value?: UpdateWorldEmoteWheelResponseDataWheelItem | null): any {
  return value as any;
}

