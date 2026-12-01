import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareOrdersItem {
  id: string;
  seriesId: string;
  side: ListVaultMarketShareOrdersItemSideEnum;
  type: ListVaultMarketShareOrdersItemTypeEnum;
  tif: ListVaultMarketShareOrdersItemTifEnum;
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

export enum ListVaultMarketShareOrdersItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum ListVaultMarketShareOrdersItemTypeEnum {
  Limit = 'limit',
  Market = 'market'
}/**
*/
export enum ListVaultMarketShareOrdersItemTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}

export function ListVaultMarketShareOrdersItemFromJSON(json: any): ListVaultMarketShareOrdersItem {
  return ListVaultMarketShareOrdersItemFromJSONTyped(json, false);
}

export function ListVaultMarketShareOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareOrdersItem {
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

export function ListVaultMarketShareOrdersItemToJSON(value?: ListVaultMarketShareOrdersItem | null): any {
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

