import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseUnderlying {
  kind: GetVaultMarketOptionAnalyticResponseUnderlyingKindEnum;
  ref: string;
  name: string;
  spotCents?: number | null;
  spotAsOf?: string | null;
  spotSource: GetVaultMarketOptionAnalyticResponseUnderlyingSpotSourceEnum;
}

export enum GetVaultMarketOptionAnalyticResponseUnderlyingKindEnum {
  Key = 'key',
  Share = 'share',
  Index = 'index'
}/**
*/
export enum GetVaultMarketOptionAnalyticResponseUnderlyingSpotSourceEnum {
  IndexClose = 'index_close',
  Mark = 'mark',
  ShareVwap = 'share_vwap'
}

export function GetVaultMarketOptionAnalyticResponseUnderlyingFromJSON(json: any): GetVaultMarketOptionAnalyticResponseUnderlying {
  return GetVaultMarketOptionAnalyticResponseUnderlyingFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseUnderlyingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseUnderlying {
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

export function GetVaultMarketOptionAnalyticResponseUnderlyingToJSON(value?: GetVaultMarketOptionAnalyticResponseUnderlying | null): any {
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

