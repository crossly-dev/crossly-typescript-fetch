import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWholesaleInvoicePayLinkResponseData {
  url: string;
  sessionId: string;
  amountCents: number;
  earlyPayDiscountCents: number;
}

export function CreateBuyerWholesaleInvoicePayLinkResponseDataFromJSON(json: any): CreateBuyerWholesaleInvoicePayLinkResponseData {
  return CreateBuyerWholesaleInvoicePayLinkResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleInvoicePayLinkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleInvoicePayLinkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'sessionId': json['sessionId'],
    'amountCents': json['amountCents'],
    'earlyPayDiscountCents': json['earlyPayDiscountCents'],
  };
}

export function CreateBuyerWholesaleInvoicePayLinkResponseDataToJSON(value?: CreateBuyerWholesaleInvoicePayLinkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'sessionId': value.sessionId,
    'amountCents': value.amountCents,
    'earlyPayDiscountCents': value.earlyPayDiscountCents,
  };
}

