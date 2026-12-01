import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAdvanceQuoteResponseSale {
  ref: string;
  askId?: string | null;
  priceCents?: number | null;
}

export function GetVaultMarketAdvanceQuoteResponseSaleFromJSON(json: any): GetVaultMarketAdvanceQuoteResponseSale {
  return GetVaultMarketAdvanceQuoteResponseSaleFromJSONTyped(json, false);
}

export function GetVaultMarketAdvanceQuoteResponseSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAdvanceQuoteResponseSale {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'askId': !exists(json, 'askId') ? undefined : json['askId'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
  };
}

export function GetVaultMarketAdvanceQuoteResponseSaleToJSON(value?: GetVaultMarketAdvanceQuoteResponseSale | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'askId': value.askId,
    'priceCents': value.priceCents,
  };
}

