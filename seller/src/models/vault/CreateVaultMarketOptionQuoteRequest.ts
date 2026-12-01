import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionQuoteRequest {
  contractId: string;
  side: CreateVaultMarketOptionQuoteRequestSideEnum;
  quantity: number;
  quoteMode?: CreateVaultMarketOptionQuoteRequestQuoteModeEnum;
  priceCents?: number;
  iv?: number;
  subaccountId?: string | null;
}

export enum CreateVaultMarketOptionQuoteRequestSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketOptionQuoteRequestQuoteModeEnum {
  Price = 'price',
  Iv = 'iv'
}

export function CreateVaultMarketOptionQuoteRequestFromJSON(json: any): CreateVaultMarketOptionQuoteRequest {
  return CreateVaultMarketOptionQuoteRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionQuoteRequest {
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
  };
}

export function CreateVaultMarketOptionQuoteRequestToJSON(value?: CreateVaultMarketOptionQuoteRequest | null): any {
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
  };
}

