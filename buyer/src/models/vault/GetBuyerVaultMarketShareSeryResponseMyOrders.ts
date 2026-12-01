import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryResponseMyOrders {
  id: string;
  seriesId: string;
  side: GetBuyerVaultMarketShareSeryResponseMyOrdersSideEnum;
  type: GetBuyerVaultMarketShareSeryResponseMyOrdersTypeEnum;
  tif: GetBuyerVaultMarketShareSeryResponseMyOrdersTifEnum;
  postOnly: boolean;
  shares: number;
  filledShares: number;
  remainingShares: number;
  limitCents: number;
  amountCents?: number | null;
  avgFillCents?: number | null;
  status: string;
  rejectReason?: string | null;
  expiresAt?: string | null;
  jointVaultId?: string | null;
  createdAt: string;
}

export enum GetBuyerVaultMarketShareSeryResponseMyOrdersSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum GetBuyerVaultMarketShareSeryResponseMyOrdersTypeEnum {
  Limit = 'limit',
  Market = 'market'
}/**
*/
export enum GetBuyerVaultMarketShareSeryResponseMyOrdersTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}

export function GetBuyerVaultMarketShareSeryResponseMyOrdersFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseMyOrders {
  return GetBuyerVaultMarketShareSeryResponseMyOrdersFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseMyOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseMyOrders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'seriesId': json['seriesId'],
    'side': json['side'],
    'type': json['type'],
    'tif': json['tif'],
    'postOnly': json['postOnly'],
    'shares': json['shares'],
    'filledShares': json['filledShares'],
    'remainingShares': json['remainingShares'],
    'limitCents': json['limitCents'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'avgFillCents': !exists(json, 'avgFillCents') ? undefined : json['avgFillCents'],
    'status': json['status'],
    'rejectReason': !exists(json, 'rejectReason') ? undefined : json['rejectReason'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'jointVaultId': !exists(json, 'jointVaultId') ? undefined : json['jointVaultId'],
    'createdAt': json['createdAt'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseMyOrdersToJSON(value?: GetBuyerVaultMarketShareSeryResponseMyOrders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'seriesId': value.seriesId,
    'side': value.side,
    'type': value.type,
    'tif': value.tif,
    'postOnly': value.postOnly,
    'shares': value.shares,
    'filledShares': value.filledShares,
    'remainingShares': value.remainingShares,
    'limitCents': value.limitCents,
    'amountCents': value.amountCents,
    'avgFillCents': value.avgFillCents,
    'status': value.status,
    'rejectReason': value.rejectReason,
    'expiresAt': value.expiresAt,
    'jointVaultId': value.jointVaultId,
    'createdAt': value.createdAt,
  };
}

