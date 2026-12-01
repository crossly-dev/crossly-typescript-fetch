import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketMetalSpotItem {
  metal: ListMarketMetalSpotItemMetalEnum;
  priceCents?: number | null;
  fetchedAt?: string | null;
  stale: boolean;
}

export enum ListMarketMetalSpotItemMetalEnum {
  Gold = 'gold',
  Silver = 'silver',
  Platinum = 'platinum',
  Palladium = 'palladium'
}

export function ListMarketMetalSpotItemFromJSON(json: any): ListMarketMetalSpotItem {
  return ListMarketMetalSpotItemFromJSONTyped(json, false);
}

export function ListMarketMetalSpotItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketMetalSpotItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metal': json['metal'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'fetchedAt': !exists(json, 'fetchedAt') ? undefined : json['fetchedAt'],
    'stale': json['stale'],
  };
}

export function ListMarketMetalSpotItemToJSON(value?: ListMarketMetalSpotItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metal': value.metal,
    'priceCents': value.priceCents,
    'fetchedAt': value.fetchedAt,
    'stale': value.stale,
  };
}

