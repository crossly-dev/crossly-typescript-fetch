import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOpeningItemMark {
  cents?: number | null;
  quality: ListVaultMarketOpeningItemMarkQualityEnum;
  asOf?: string | null;
}

export enum ListVaultMarketOpeningItemMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function ListVaultMarketOpeningItemMarkFromJSON(json: any): ListVaultMarketOpeningItemMark {
  return ListVaultMarketOpeningItemMarkFromJSONTyped(json, false);
}

export function ListVaultMarketOpeningItemMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemMark {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'quality': json['quality'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
  };
}

export function ListVaultMarketOpeningItemMarkToJSON(value?: ListVaultMarketOpeningItemMark | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'quality': value.quality,
    'asOf': value.asOf,
  };
}

