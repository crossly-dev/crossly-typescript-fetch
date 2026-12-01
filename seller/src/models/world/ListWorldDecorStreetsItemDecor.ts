import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldDecorStreetsItemDecor {
  lamp?: string | null;
  banner?: string | null;
  bannerColour?: ListWorldDecorStreetsItemDecorBannerColourEnum;
  paving?: string | null;
  arch?: string | null;
}

export enum ListWorldDecorStreetsItemDecorBannerColourEnum {
  Blue = 'blue',
  Green = 'green',
  Purple = 'purple',
  Red = 'red',
  Teal = 'teal',
  Cream = 'cream',
  Ink = 'ink',
  Amber = 'amber'
}

export function ListWorldDecorStreetsItemDecorFromJSON(json: any): ListWorldDecorStreetsItemDecor {
  return ListWorldDecorStreetsItemDecorFromJSONTyped(json, false);
}

export function ListWorldDecorStreetsItemDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorStreetsItemDecor {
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

export function ListWorldDecorStreetsItemDecorToJSON(value?: ListWorldDecorStreetsItemDecor | null): any {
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

