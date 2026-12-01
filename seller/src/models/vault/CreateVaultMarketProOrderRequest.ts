import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketProOrderRequest {
  bookKey: string;
  side: CreateVaultMarketProOrderRequestSideEnum;
  quantity: number;
  type?: CreateVaultMarketProOrderRequestTypeEnum;
  tif?: CreateVaultMarketProOrderRequestTifEnum;
  limitCents?: number;
  stopCents?: number;
  postOnly?: boolean;
  displayQuantity?: number;
  expiresAt?: string;
  algo?: CreateVaultMarketProOrderRequestAlgoEnum;
  algoEndsAt?: string;
  funding?: CreateVaultMarketProOrderRequestFundingEnum;
  stripePaymentMethodId?: string;
  clientOrderId?: string;
  subaccountId?: string;
}

export enum CreateVaultMarketProOrderRequestSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketProOrderRequestTypeEnum {
  Limit = 'limit',
  Market = 'market',
  Stop = 'stop',
  StopLimit = 'stop_limit'
}/**
*/
export enum CreateVaultMarketProOrderRequestTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc',
  Fok = 'fok'
}/**
*/
export enum CreateVaultMarketProOrderRequestAlgoEnum {
  Twap = 'twap',
  Vwap = 'vwap'
}/**
*/
export enum CreateVaultMarketProOrderRequestFundingEnum {
  Card = 'card',
  Custodian = 'custodian'
}

export function CreateVaultMarketProOrderRequestFromJSON(json: any): CreateVaultMarketProOrderRequest {
  return CreateVaultMarketProOrderRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketProOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'side': json['side'],
    'quantity': json['quantity'],
    'type': !exists(json, 'type') ? undefined : json['type'],
    'tif': !exists(json, 'tif') ? undefined : json['tif'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'stopCents': !exists(json, 'stopCents') ? undefined : json['stopCents'],
    'postOnly': !exists(json, 'postOnly') ? undefined : json['postOnly'],
    'displayQuantity': !exists(json, 'displayQuantity') ? undefined : json['displayQuantity'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'algo': !exists(json, 'algo') ? undefined : json['algo'],
    'algoEndsAt': !exists(json, 'algoEndsAt') ? undefined : json['algoEndsAt'],
    'funding': !exists(json, 'funding') ? undefined : json['funding'],
    'stripePaymentMethodId': !exists(json, 'stripePaymentMethodId') ? undefined : json['stripePaymentMethodId'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
  };
}

export function CreateVaultMarketProOrderRequestToJSON(value?: CreateVaultMarketProOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'side': value.side,
    'quantity': value.quantity,
    'type': value.type,
    'tif': value.tif,
    'limitCents': value.limitCents,
    'stopCents': value.stopCents,
    'postOnly': value.postOnly,
    'displayQuantity': value.displayQuantity,
    'expiresAt': value.expiresAt,
    'algo': value.algo,
    'algoEndsAt': value.algoEndsAt,
    'funding': value.funding,
    'stripePaymentMethodId': value.stripePaymentMethodId,
    'clientOrderId': value.clientOrderId,
    'subaccountId': value.subaccountId,
  };
}

