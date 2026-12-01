import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticPerformanceResponseDataRows {
  listingId: string;
  inventoryItemIds: Array<string>;
  title: string;
  imageUrl?: string | null;
  brand?: string | null;
  categoryMain?: string | null;
  condition?: string | null;
  size?: string | null;
  status: string;
  priceCents?: number | null;
  firstListedAt?: string | null;
  daysListed?: number | null;
  channels: Array<{ [key: string]: any; }>;
  views?: number | null;
  favorites?: number | null;
  offers: number;
  conversations: number;
  unitsSold: number;
  netSalesCents: number;
  netProfitCents?: number | null;
  marginRate?: number | null;
  daysToSell?: number | null;
  costKnown: boolean;
  detailsPending: boolean;
  lastActivityAt?: string | null;
  healthScore: number;
  /**
   * P(sells in the next 30 days), 0..1 (api-engage analytics/predictive/sell-probability.ts): null when the row
   * has nothing left to sell (sold, ended) or is not live anywhere.
   */
  sellProbability?: number | null;
}

export function GetAnalyticPerformanceResponseDataRowsFromJSON(json: any): GetAnalyticPerformanceResponseDataRows {
  return GetAnalyticPerformanceResponseDataRowsFromJSONTyped(json, false);
}

export function GetAnalyticPerformanceResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticPerformanceResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'inventoryItemIds': json['inventoryItemIds'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'categoryMain': !exists(json, 'categoryMain') ? undefined : json['categoryMain'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'status': json['status'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'firstListedAt': !exists(json, 'firstListedAt') ? undefined : json['firstListedAt'],
    'daysListed': !exists(json, 'daysListed') ? undefined : json['daysListed'],
    'channels': json['channels'],
    'views': !exists(json, 'views') ? undefined : json['views'],
    'favorites': !exists(json, 'favorites') ? undefined : json['favorites'],
    'offers': json['offers'],
    'conversations': json['conversations'],
    'unitsSold': json['unitsSold'],
    'netSalesCents': json['netSalesCents'],
    'netProfitCents': !exists(json, 'netProfitCents') ? undefined : json['netProfitCents'],
    'marginRate': !exists(json, 'marginRate') ? undefined : json['marginRate'],
    'daysToSell': !exists(json, 'daysToSell') ? undefined : json['daysToSell'],
    'costKnown': json['costKnown'],
    'detailsPending': json['detailsPending'],
    'lastActivityAt': !exists(json, 'lastActivityAt') ? undefined : json['lastActivityAt'],
    'healthScore': json['healthScore'],
    'sellProbability': !exists(json, 'sellProbability') ? undefined : json['sellProbability'],
  };
}

export function GetAnalyticPerformanceResponseDataRowsToJSON(value?: GetAnalyticPerformanceResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'inventoryItemIds': value.inventoryItemIds,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'brand': value.brand,
    'categoryMain': value.categoryMain,
    'condition': value.condition,
    'size': value.size,
    'status': value.status,
    'priceCents': value.priceCents,
    'firstListedAt': value.firstListedAt,
    'daysListed': value.daysListed,
    'channels': value.channels,
    'views': value.views,
    'favorites': value.favorites,
    'offers': value.offers,
    'conversations': value.conversations,
    'unitsSold': value.unitsSold,
    'netSalesCents': value.netSalesCents,
    'netProfitCents': value.netProfitCents,
    'marginRate': value.marginRate,
    'daysToSell': value.daysToSell,
    'costKnown': value.costKnown,
    'detailsPending': value.detailsPending,
    'lastActivityAt': value.lastActivityAt,
    'healthScore': value.healthScore,
    'sellProbability': value.sellProbability,
  };
}

