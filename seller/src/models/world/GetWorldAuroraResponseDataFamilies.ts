import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAuroraResponseDataFamilies {
  key: GetWorldAuroraResponseDataFamiliesKeyEnum;
  label: string;
  colour: string;
  count: number;
}

export enum GetWorldAuroraResponseDataFamiliesKeyEnum {
  Other = 'other',
  Media = 'media',
  Cards = 'cards',
  Coins = 'coins',
  Jewellery = 'jewellery',
  Electronics = 'electronics',
  Fashion = 'fashion',
  Toys = 'toys'
}

export function GetWorldAuroraResponseDataFamiliesFromJSON(json: any): GetWorldAuroraResponseDataFamilies {
  return GetWorldAuroraResponseDataFamiliesFromJSONTyped(json, false);
}

export function GetWorldAuroraResponseDataFamiliesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAuroraResponseDataFamilies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'colour': json['colour'],
    'count': json['count'],
  };
}

export function GetWorldAuroraResponseDataFamiliesToJSON(value?: GetWorldAuroraResponseDataFamilies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'colour': value.colour,
    'count': value.count,
  };
}

