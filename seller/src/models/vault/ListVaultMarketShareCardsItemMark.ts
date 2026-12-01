import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareCardsItemMark {
  cents?: number | null;
  quality: ListVaultMarketShareCardsItemMarkQualityEnum;
  asOf?: string | null;
}

export enum ListVaultMarketShareCardsItemMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function ListVaultMarketShareCardsItemMarkFromJSON(json: any): ListVaultMarketShareCardsItemMark {
  return ListVaultMarketShareCardsItemMarkFromJSONTyped(json, false);
}

export function ListVaultMarketShareCardsItemMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemMark {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'quality': json['quality'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
  };
}

export function ListVaultMarketShareCardsItemMarkToJSON(value?: ListVaultMarketShareCardsItemMark | null): any {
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

