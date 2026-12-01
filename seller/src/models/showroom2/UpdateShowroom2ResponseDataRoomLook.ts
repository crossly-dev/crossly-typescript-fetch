import { exists, mapValues } from '../../runtime.ts';
export interface UpdateShowroom2ResponseDataRoomLook {
  theme?: UpdateShowroom2ResponseDataRoomLookThemeEnum;
  wall?: UpdateShowroom2ResponseDataRoomLookWallEnum;
  floor?: UpdateShowroom2ResponseDataRoomLookFloorEnum;
  coveColour?: string | null;
  coveIntensity?: number | null;
  shopfront?: string | null;
  shopfrontColour?: string | null;
  facade?: string | null;
  signStyle?: string | null;
  signFont?: string | null;
  windowMood?: UpdateShowroom2ResponseDataRoomLookWindowMoodEnum;
}

export enum UpdateShowroom2ResponseDataRoomLookThemeEnum {
  Studio = 'studio',
  Noir = 'noir',
  Daylight = 'daylight',
  Vitrine = 'vitrine',
  Street = 'street',
  Storybook = 'storybook'
}/**
*/
export enum UpdateShowroom2ResponseDataRoomLookWallEnum {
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
export enum UpdateShowroom2ResponseDataRoomLookFloorEnum {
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
export enum UpdateShowroom2ResponseDataRoomLookWindowMoodEnum {
  None = 'none',
  Party = 'party',
  Warm = 'warm',
  Candle = 'candle',
  Cool = 'cool'
}

export function UpdateShowroom2ResponseDataRoomLookFromJSON(json: any): UpdateShowroom2ResponseDataRoomLook {
  return UpdateShowroom2ResponseDataRoomLookFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataRoomLookFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataRoomLook {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'wall': !exists(json, 'wall') ? undefined : json['wall'],
    'floor': !exists(json, 'floor') ? undefined : json['floor'],
    'coveColour': !exists(json, 'coveColour') ? undefined : json['coveColour'],
    'coveIntensity': !exists(json, 'coveIntensity') ? undefined : json['coveIntensity'],
    'shopfront': !exists(json, 'shopfront') ? undefined : json['shopfront'],
    'shopfrontColour': !exists(json, 'shopfrontColour') ? undefined : json['shopfrontColour'],
    'facade': !exists(json, 'facade') ? undefined : json['facade'],
    'signStyle': !exists(json, 'signStyle') ? undefined : json['signStyle'],
    'signFont': !exists(json, 'signFont') ? undefined : json['signFont'],
    'windowMood': !exists(json, 'windowMood') ? undefined : json['windowMood'],
  };
}

export function UpdateShowroom2ResponseDataRoomLookToJSON(value?: UpdateShowroom2ResponseDataRoomLook | null): any {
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

