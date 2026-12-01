import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseUnderlying {
  kind: GetBuyerVaultMarketOptionAnalyticResponseUnderlyingKindEnum;
  ref: string;
  name: string;
  spotCents?: number | null;
  spotAsOf?: string | null;
  spotSource: GetBuyerVaultMarketOptionAnalyticResponseUnderlyingSpotSourceEnum;
}

export enum GetBuyerVaultMarketOptionAnalyticResponseUnderlyingKindEnum {
  Key = 'key',
  Share = 'share',
  Index = 'index'
}/**
*/
export enum GetBuyerVaultMarketOptionAnalyticResponseUnderlyingSpotSourceEnum {
  IndexClose = 'index_close',
  Mark = 'mark',
  ShareVwap = 'share_vwap'
}

export function GetBuyerVaultMarketOptionAnalyticResponseUnderlyingFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseUnderlying {
  return GetBuyerVaultMarketOptionAnalyticResponseUnderlyingFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseUnderlyingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseUnderlying {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'ref': json['ref'],
    'name': json['name'],
    'spotCents': !exists(json, 'spotCents') ? undefined : json['spotCents'],
    'spotAsOf': !exists(json, 'spotAsOf') ? undefined : json['spotAsOf'],
    'spotSource': json['spotSource'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseUnderlyingToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseUnderlying | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'ref': value.ref,
    'name': value.name,
    'spotCents': value.spotCents,
    'spotAsOf': value.spotAsOf,
    'spotSource': value.spotSource,
  };
}

