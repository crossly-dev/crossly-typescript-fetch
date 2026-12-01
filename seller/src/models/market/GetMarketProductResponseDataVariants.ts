import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketProductResponseDataVariants {
  id: string;
  label: string;
  sortKey: number;
  externalId?: string | null;
  skuId: string;
  externalSource?: string | null;
  externalSyncedAt?: Date | null;
  lastSaleCents?: number | null;
  tradesCount: number;
  lastSaleAt?: Date | null;
  bestBidCents?: number | null;
  bestAskCents?: number | null;
}

export function GetMarketProductResponseDataVariantsFromJSON(json: any): GetMarketProductResponseDataVariants {
  return GetMarketProductResponseDataVariantsFromJSONTyped(json, false);
}

export function GetMarketProductResponseDataVariantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseDataVariants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'sortKey': json['sortKey'],
    'externalId': !exists(json, 'externalId') ? undefined : json['externalId'],
    'skuId': json['skuId'],
    'externalSource': !exists(json, 'externalSource') ? undefined : json['externalSource'],
    'externalSyncedAt': !exists(json, 'externalSyncedAt') ? undefined : (json['externalSyncedAt'] === null ? null : new Date(json['externalSyncedAt'])),
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'tradesCount': json['tradesCount'],
    'lastSaleAt': !exists(json, 'lastSaleAt') ? undefined : (json['lastSaleAt'] === null ? null : new Date(json['lastSaleAt'])),
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'bestAskCents': !exists(json, 'bestAskCents') ? undefined : json['bestAskCents'],
  };
}

export function GetMarketProductResponseDataVariantsToJSON(value?: GetMarketProductResponseDataVariants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'sortKey': value.sortKey,
    'externalId': value.externalId,
    'skuId': value.skuId,
    'externalSource': value.externalSource,
    'externalSyncedAt': value.externalSyncedAt === undefined ? undefined : (value.externalSyncedAt === null ? null : value.externalSyncedAt.toISOString()),
    'lastSaleCents': value.lastSaleCents,
    'tradesCount': value.tradesCount,
    'lastSaleAt': value.lastSaleAt === undefined ? undefined : (value.lastSaleAt === null ? null : value.lastSaleAt.toISOString()),
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
  };
}

