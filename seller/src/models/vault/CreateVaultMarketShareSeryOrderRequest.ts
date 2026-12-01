import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryOrderRequest {
  side: CreateVaultMarketShareSeryOrderRequestSideEnum;
  type: CreateVaultMarketShareSeryOrderRequestTypeEnum;
  tif?: CreateVaultMarketShareSeryOrderRequestTifEnum;
  shares?: number | null;
  amountCents?: number | null;
  limitCents?: number | null;
  expiresAt?: any | null;
  postOnly?: boolean | null;
  requestId?: any | null;
  jointVaultId?: any | null;
}

export enum CreateVaultMarketShareSeryOrderRequestSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketShareSeryOrderRequestTypeEnum {
  Limit = 'limit',
  Market = 'market'
}/**
*/
export enum CreateVaultMarketShareSeryOrderRequestTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}

export function CreateVaultMarketShareSeryOrderRequestFromJSON(json: any): CreateVaultMarketShareSeryOrderRequest {
  return CreateVaultMarketShareSeryOrderRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'side': json['side'],
    'type': json['type'],
    'tif': !exists(json, 'tif') ? undefined : json['tif'],
    'shares': !exists(json, 'shares') ? undefined : json['shares'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'postOnly': !exists(json, 'postOnly') ? undefined : json['postOnly'],
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
    'jointVaultId': !exists(json, 'jointVaultId') ? undefined : json['jointVaultId'],
  };
}

export function CreateVaultMarketShareSeryOrderRequestToJSON(value?: CreateVaultMarketShareSeryOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'side': value.side,
    'type': value.type,
    'tif': value.tif,
    'shares': value.shares,
    'amountCents': value.amountCents,
    'limitCents': value.limitCents,
    'expiresAt': value.expiresAt,
    'postOnly': value.postOnly,
    'requestId': value.requestId,
    'jointVaultId': value.jointVaultId,
  };
}

