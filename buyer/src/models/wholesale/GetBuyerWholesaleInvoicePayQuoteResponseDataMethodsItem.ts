export enum GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem {
  Card = 'card',
  Ach = 'ach'
}

export function GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemFromJSON(json: any): GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem {
  return GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemFromJSONTyped(json, false);
}

export function GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem {
  return json as GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem;
}

export function GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemToJSON(value?: GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem | null): any {
  return value as any;
}

