import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionChainResponseUnderlying {
  kind: GetBuyerVaultMarketOptionChainResponseUnderlyingKindEnum;
  ref: string;
  name: string;
  code: string;
  spotCents?: number | null;
  spotAsOf?: string | null;
  spotQuality: string;
  spotSource: GetBuyerVaultMarketOptionChainResponseUnderlyingSpotSourceEnum;
}

export enum GetBuyerVaultMarketOptionChainResponseUnderlyingKindEnum {
  Key = 'key',
  Share = 'share',
  Index = 'index'
}/**
*/
export enum GetBuyerVaultMarketOptionChainResponseUnderlyingSpotSourceEnum {
  IndexClose = 'index_close',
  Mark = 'mark',
  ShareVwap = 'share_vwap'
}

export function GetBuyerVaultMarketOptionChainResponseUnderlyingFromJSON(json: any): GetBuyerVaultMarketOptionChainResponseUnderlying {
  return GetBuyerVaultMarketOptionChainResponseUnderlyingFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionChainResponseUnderlyingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionChainResponseUnderlying {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'ref': json['ref'],
    'name': json['name'],
    'code': json['code'],
    'spotCents': !exists(json, 'spotCents') ? undefined : json['spotCents'],
    'spotAsOf': !exists(json, 'spotAsOf') ? undefined : json['spotAsOf'],
    'spotQuality': json['spotQuality'],
    'spotSource': json['spotSource'],
  };
}

export function GetBuyerVaultMarketOptionChainResponseUnderlyingToJSON(value?: GetBuyerVaultMarketOptionChainResponseUnderlying | null): any {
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
    'code': value.code,
    'spotCents': value.spotCents,
    'spotAsOf': value.spotAsOf,
    'spotQuality': value.spotQuality,
    'spotSource': value.spotSource,
  };
}

