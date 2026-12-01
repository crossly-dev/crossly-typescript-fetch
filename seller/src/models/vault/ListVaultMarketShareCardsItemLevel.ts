import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareCardsItemLevel {
  value?: number | null;
  asOf?: string | null;
  quality: string;
  n: number;
  insufficient: boolean;
}

export function ListVaultMarketShareCardsItemLevelFromJSON(json: any): ListVaultMarketShareCardsItemLevel {
  return ListVaultMarketShareCardsItemLevelFromJSONTyped(json, false);
}

export function ListVaultMarketShareCardsItemLevelFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemLevel {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'quality': json['quality'],
    'n': json['n'],
    'insufficient': json['insufficient'],
  };
}

export function ListVaultMarketShareCardsItemLevelToJSON(value?: ListVaultMarketShareCardsItemLevel | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'asOf': value.asOf,
    'quality': value.quality,
    'n': value.n,
    'insufficient': value.insufficient,
  };
}

