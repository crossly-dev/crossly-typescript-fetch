import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketSharePaperSeryOrderResponse {
  id: string;
  seriesId: string;
  side: CreateVaultMarketSharePaperSeryOrderResponseSideEnum;
  type: CreateVaultMarketSharePaperSeryOrderResponseTypeEnum;
  tif: CreateVaultMarketSharePaperSeryOrderResponseTifEnum;
  postOnly: boolean;
  shares: number;
  filledShares: number;
  limitCents: number;
  amountCents?: number | null;
  status: string;
  expiresAt?: string | null;
  createdAt: string;
  paper: boolean;
}

export enum CreateVaultMarketSharePaperSeryOrderResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketSharePaperSeryOrderResponseTypeEnum {
  Limit = 'limit',
  Market = 'market'
}/**
*/
export enum CreateVaultMarketSharePaperSeryOrderResponseTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}

export function CreateVaultMarketSharePaperSeryOrderResponseFromJSON(json: any): CreateVaultMarketSharePaperSeryOrderResponse {
  return CreateVaultMarketSharePaperSeryOrderResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketSharePaperSeryOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSharePaperSeryOrderResponse {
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
    'limitCents': json['limitCents'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'status': json['status'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'createdAt': json['createdAt'],
    'paper': json['paper'],
  };
}

export function CreateVaultMarketSharePaperSeryOrderResponseToJSON(value?: CreateVaultMarketSharePaperSeryOrderResponse | null): any {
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
    'limitCents': value.limitCents,
    'amountCents': value.amountCents,
    'status': value.status,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
    'paper': value.paper,
  };
}

