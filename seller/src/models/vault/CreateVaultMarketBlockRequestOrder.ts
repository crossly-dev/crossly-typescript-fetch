import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketBlockRequestOrder {
  quantity: number;
  side: CreateVaultMarketBlockRequestOrderSideEnum;
  bookKey: string;
  expiresAt?: string;
  type?: CreateVaultMarketBlockRequestOrderTypeEnum;
  tif?: CreateVaultMarketBlockRequestOrderTifEnum;
  clientOrderId?: string;
  limitCents?: number;
  postOnly?: boolean;
  stopCents?: number;
  displayQuantity?: number;
  algo?: CreateVaultMarketBlockRequestOrderAlgoEnum;
  algoEndsAt?: string;
}

export enum CreateVaultMarketBlockRequestOrderSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketBlockRequestOrderTypeEnum {
  Limit = 'limit',
  Market = 'market',
  Stop = 'stop',
  StopLimit = 'stop_limit'
}/**
*/
export enum CreateVaultMarketBlockRequestOrderTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc',
  Fok = 'fok'
}/**
*/
export enum CreateVaultMarketBlockRequestOrderAlgoEnum {
  Twap = 'twap',
  Vwap = 'vwap'
}

export function CreateVaultMarketBlockRequestOrderFromJSON(json: any): CreateVaultMarketBlockRequestOrder {
  return CreateVaultMarketBlockRequestOrderFromJSONTyped(json, false);
}

export function CreateVaultMarketBlockRequestOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketBlockRequestOrder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quantity': json['quantity'],
    'side': json['side'],
    'bookKey': json['bookKey'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'type': !exists(json, 'type') ? undefined : json['type'],
    'tif': !exists(json, 'tif') ? undefined : json['tif'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'postOnly': !exists(json, 'postOnly') ? undefined : json['postOnly'],
    'stopCents': !exists(json, 'stopCents') ? undefined : json['stopCents'],
    'displayQuantity': !exists(json, 'displayQuantity') ? undefined : json['displayQuantity'],
    'algo': !exists(json, 'algo') ? undefined : json['algo'],
    'algoEndsAt': !exists(json, 'algoEndsAt') ? undefined : json['algoEndsAt'],
  };
}

export function CreateVaultMarketBlockRequestOrderToJSON(value?: CreateVaultMarketBlockRequestOrder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quantity': value.quantity,
    'side': value.side,
    'bookKey': value.bookKey,
    'expiresAt': value.expiresAt,
    'type': value.type,
    'tif': value.tif,
    'clientOrderId': value.clientOrderId,
    'limitCents': value.limitCents,
    'postOnly': value.postOnly,
    'stopCents': value.stopCents,
    'displayQuantity': value.displayQuantity,
    'algo': value.algo,
    'algoEndsAt': value.algoEndsAt,
  };
}

