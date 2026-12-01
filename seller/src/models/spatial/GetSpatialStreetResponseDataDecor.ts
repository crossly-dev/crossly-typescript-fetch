import { exists, mapValues } from '../../runtime.ts';
/**
 * The owner's decor (shared street-decor.ts): lamps, banners, paving, arch. Empty = the street's own look.
 */
export interface GetSpatialStreetResponseDataDecor {
  lamp?: string | null;
  banner?: string | null;
  bannerColour?: GetSpatialStreetResponseDataDecorBannerColourEnum;
  paving?: string | null;
  arch?: string | null;
}

export enum GetSpatialStreetResponseDataDecorBannerColourEnum {
  Blue = 'blue',
  Green = 'green',
  Purple = 'purple',
  Red = 'red',
  Teal = 'teal',
  Cream = 'cream',
  Ink = 'ink',
  Amber = 'amber'
}

export function GetSpatialStreetResponseDataDecorFromJSON(json: any): GetSpatialStreetResponseDataDecor {
  return GetSpatialStreetResponseDataDecorFromJSONTyped(json, false);
}

export function GetSpatialStreetResponseDataDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataDecor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lamp': !exists(json, 'lamp') ? undefined : json['lamp'],
    'banner': !exists(json, 'banner') ? undefined : json['banner'],
    'bannerColour': !exists(json, 'bannerColour') ? undefined : json['bannerColour'],
    'paving': !exists(json, 'paving') ? undefined : json['paving'],
    'arch': !exists(json, 'arch') ? undefined : json['arch'],
  };
}

export function GetSpatialStreetResponseDataDecorToJSON(value?: GetSpatialStreetResponseDataDecor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lamp': value.lamp,
    'banner': value.banner,
    'bannerColour': value.bannerColour,
    'paving': value.paving,
    'arch': value.arch,
  };
}

