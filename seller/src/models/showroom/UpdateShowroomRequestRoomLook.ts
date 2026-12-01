import { exists, mapValues } from '../../runtime.ts';
export interface UpdateShowroomRequestRoomLook {
  theme: UpdateShowroomRequestRoomLookThemeEnum;
  wall: UpdateShowroomRequestRoomLookWallEnum;
  floor: UpdateShowroomRequestRoomLookFloorEnum;
  coveColour: string | null;
  coveIntensity: number | null;
  shopfront: string | null;
  shopfrontColour: string | null;
  facade: string | null;
  signStyle: string | null;
  signFont: string | null;
  windowMood: UpdateShowroomRequestRoomLookWindowMoodEnum;
}

export enum UpdateShowroomRequestRoomLookThemeEnum {
  Studio = 'studio',
  Noir = 'noir',
  Daylight = 'daylight',
  Vitrine = 'vitrine',
  Street = 'street',
  Storybook = 'storybook'
}/**
*/
export enum UpdateShowroomRequestRoomLookWallEnum {
  Metal = 'metal',
  Plaster = 'plaster',
  Concrete = 'concrete',
  Wood = 'wood',
  Walnut = 'walnut',
  Leather = 'leather',
  Felt = 'felt',
  Cardboard = 'cardboard',
  Marble = 'marble',
  Oak = 'oak',
  BrushedSteel = 'brushed_steel',
  Carpet = 'carpet',
  Tile = 'tile',
  PaintedMetal = 'painted_metal'
}/**
*/
export enum UpdateShowroomRequestRoomLookFloorEnum {
  Metal = 'metal',
  Plaster = 'plaster',
  Concrete = 'concrete',
  Wood = 'wood',
  Walnut = 'walnut',
  Leather = 'leather',
  Felt = 'felt',
  Cardboard = 'cardboard',
  Marble = 'marble',
  Oak = 'oak',
  BrushedSteel = 'brushed_steel',
  Carpet = 'carpet',
  Tile = 'tile',
  PaintedMetal = 'painted_metal'
}/**
*/
export enum UpdateShowroomRequestRoomLookWindowMoodEnum {
  None = 'none',
  Party = 'party',
  Warm = 'warm',
  Candle = 'candle',
  Cool = 'cool'
}

export function UpdateShowroomRequestRoomLookFromJSON(json: any): UpdateShowroomRequestRoomLook {
  return UpdateShowroomRequestRoomLookFromJSONTyped(json, false);
}

export function UpdateShowroomRequestRoomLookFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomRequestRoomLook {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'theme': json['theme'],
    'wall': json['wall'],
    'floor': json['floor'],
    'coveColour': json['coveColour'],
    'coveIntensity': json['coveIntensity'],
    'shopfront': json['shopfront'],
    'shopfrontColour': json['shopfrontColour'],
    'facade': json['facade'],
    'signStyle': json['signStyle'],
    'signFont': json['signFont'],
    'windowMood': json['windowMood'],
  };
}

export function UpdateShowroomRequestRoomLookToJSON(value?: UpdateShowroomRequestRoomLook | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'theme': value.theme,
    'wall': value.wall,
    'floor': value.floor,
    'coveColour': value.coveColour,
    'coveIntensity': value.coveIntensity,
    'shopfront': value.shopfront,
    'shopfrontColour': value.shopfrontColour,
    'facade': value.facade,
    'signStyle': value.signStyle,
    'signFont': value.signFont,
    'windowMood': value.windowMood,
  };
}

