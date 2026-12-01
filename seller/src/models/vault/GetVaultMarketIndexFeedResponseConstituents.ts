import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexFeedResponseConstituents {
  bookKey: string;
  markCents?: number | null;
  markDay?: string | null;
  quality: string;
  source: string;
  tradeCount: number;
  confidenceBps?: number | null;
  asOf?: string | null;
  stale: boolean;
  pricedToday: boolean;
  inRatio: boolean;
}

export function GetVaultMarketIndexFeedResponseConstituentsFromJSON(json: any): GetVaultMarketIndexFeedResponseConstituents {
  return GetVaultMarketIndexFeedResponseConstituentsFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedResponseConstituentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedResponseConstituents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markDay': !exists(json, 'markDay') ? undefined : json['markDay'],
    'quality': json['quality'],
    'source': json['source'],
    'tradeCount': json['tradeCount'],
    'confidenceBps': !exists(json, 'confidenceBps') ? undefined : json['confidenceBps'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'stale': json['stale'],
    'pricedToday': json['pricedToday'],
    'inRatio': json['inRatio'],
  };
}

export function GetVaultMarketIndexFeedResponseConstituentsToJSON(value?: GetVaultMarketIndexFeedResponseConstituents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'markDay': value.markDay,
    'quality': value.quality,
    'source': value.source,
    'tradeCount': value.tradeCount,
    'confidenceBps': value.confidenceBps,
    'asOf': value.asOf,
    'stale': value.stale,
    'pricedToday': value.pricedToday,
    'inRatio': value.inRatio,
  };
}

