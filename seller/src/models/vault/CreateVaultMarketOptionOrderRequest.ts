import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionOrderRequest {
  contractId: string;
  side: CreateVaultMarketOptionOrderRequestSideEnum;
  quantity: number;
  quoteMode?: CreateVaultMarketOptionOrderRequestQuoteModeEnum;
  priceCents?: number;
  iv?: number;
  subaccountId?: string | null;
  tif?: CreateVaultMarketOptionOrderRequestTifEnum;
  postOnly?: boolean;
  expiresAt?: string | null;
  clientOrderId?: string | null;
  /**
   * Partner venue: the routing terms version you accept.
   */
  termsVersion?: string | null;
}

export enum CreateVaultMarketOptionOrderRequestSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketOptionOrderRequestQuoteModeEnum {
  Price = 'price',
  Iv = 'iv'
}/**
*/
export enum CreateVaultMarketOptionOrderRequestTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}

export function CreateVaultMarketOptionOrderRequestFromJSON(json: any): CreateVaultMarketOptionOrderRequest {
  return CreateVaultMarketOptionOrderRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contractId': json['contractId'],
    'side': json['side'],
    'quantity': json['quantity'],
    'quoteMode': !exists(json, 'quoteMode') ? undefined : json['quoteMode'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
    'tif': !exists(json, 'tif') ? undefined : json['tif'],
    'postOnly': !exists(json, 'postOnly') ? undefined : json['postOnly'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
  };
}

export function CreateVaultMarketOptionOrderRequestToJSON(value?: CreateVaultMarketOptionOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contractId': value.contractId,
    'side': value.side,
    'quantity': value.quantity,
    'quoteMode': value.quoteMode,
    'priceCents': value.priceCents,
    'iv': value.iv,
    'subaccountId': value.subaccountId,
    'tif': value.tif,
    'postOnly': value.postOnly,
    'expiresAt': value.expiresAt,
    'clientOrderId': value.clientOrderId,
    'termsVersion': value.termsVersion,
  };
}

