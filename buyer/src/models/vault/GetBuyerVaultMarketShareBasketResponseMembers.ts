import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareBasketResponseMembers {
  seriesId: string;
  code?: string | null;
  title?: string | null;
  imageUrl?: string | null;
  status?: string | null;
  weightBps: number;
  liveWeightBps: number;
  priceCents?: number | null;
  myShares: number;
}

export function GetBuyerVaultMarketShareBasketResponseMembersFromJSON(json: any): GetBuyerVaultMarketShareBasketResponseMembers {
  return GetBuyerVaultMarketShareBasketResponseMembersFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareBasketResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareBasketResponseMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'weightBps': json['weightBps'],
    'liveWeightBps': json['liveWeightBps'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'myShares': json['myShares'],
  };
}

export function GetBuyerVaultMarketShareBasketResponseMembersToJSON(value?: GetBuyerVaultMarketShareBasketResponseMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'code': value.code,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'status': value.status,
    'weightBps': value.weightBps,
    'liveWeightBps': value.liveWeightBps,
    'priceCents': value.priceCents,
    'myShares': value.myShares,
  };
}

