import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem,
  GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemFromJSON,
  GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemFromJSONTyped,
  GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemToJSON,
} from './GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem.ts';

export interface GetBuyerWholesaleInvoicePayQuoteResponseData {
  invoiceId: string;
  balanceDueCents: number;
  earlyPayDiscountCents: number;
  payInFullCents: number;
  earlyPayUntil?: Date | null;
  minPartialCents: number;
  methods: Array<GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem>;
}

export function GetBuyerWholesaleInvoicePayQuoteResponseDataFromJSON(json: any): GetBuyerWholesaleInvoicePayQuoteResponseData {
  return GetBuyerWholesaleInvoicePayQuoteResponseDataFromJSONTyped(json, false);
}

export function GetBuyerWholesaleInvoicePayQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleInvoicePayQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invoiceId': json['invoiceId'],
    'balanceDueCents': json['balanceDueCents'],
    'earlyPayDiscountCents': json['earlyPayDiscountCents'],
    'payInFullCents': json['payInFullCents'],
    'earlyPayUntil': !exists(json, 'earlyPayUntil') ? undefined : (json['earlyPayUntil'] === null ? null : new Date(json['earlyPayUntil'])),
    'minPartialCents': json['minPartialCents'],
    'methods': ((json['methods'] as Array<any>).map(GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemFromJSON)),
  };
}

export function GetBuyerWholesaleInvoicePayQuoteResponseDataToJSON(value?: GetBuyerWholesaleInvoicePayQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invoiceId': value.invoiceId,
    'balanceDueCents': value.balanceDueCents,
    'earlyPayDiscountCents': value.earlyPayDiscountCents,
    'payInFullCents': value.payInFullCents,
    'earlyPayUntil': value.earlyPayUntil === undefined ? undefined : (value.earlyPayUntil === null ? null : value.earlyPayUntil.toISOString()),
    'minPartialCents': value.minPartialCents,
    'methods': ((value.methods as Array<any>).map(GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItemToJSON)),
  };
}

