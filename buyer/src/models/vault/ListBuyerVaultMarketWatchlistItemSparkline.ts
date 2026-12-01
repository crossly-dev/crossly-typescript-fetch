import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketWatchlistItemSparkline {
  day: string;
  cents: number;
}

export function ListBuyerVaultMarketWatchlistItemSparklineFromJSON(json: any): ListBuyerVaultMarketWatchlistItemSparkline {
  return ListBuyerVaultMarketWatchlistItemSparklineFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketWatchlistItemSparklineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketWatchlistItemSparkline {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'cents': json['cents'],
  };
}

export function ListBuyerVaultMarketWatchlistItemSparklineToJSON(value?: ListBuyerVaultMarketWatchlistItemSparkline | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'cents': value.cents,
  };
}

