import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleInvoicePayQuoteResponseData,
  GetBuyerWholesaleInvoicePayQuoteResponseDataFromJSON,
  GetBuyerWholesaleInvoicePayQuoteResponseDataFromJSONTyped,
  GetBuyerWholesaleInvoicePayQuoteResponseDataToJSON,
} from './GetBuyerWholesaleInvoicePayQuoteResponseData.ts';

export interface GetBuyerWholesaleInvoicePayQuoteResponse {
  data: GetBuyerWholesaleInvoicePayQuoteResponseData;
}

export function GetBuyerWholesaleInvoicePayQuoteResponseFromJSON(json: any): GetBuyerWholesaleInvoicePayQuoteResponse {
  return GetBuyerWholesaleInvoicePayQuoteResponseFromJSONTyped(json, false);
}

export function GetBuyerWholesaleInvoicePayQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleInvoicePayQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerWholesaleInvoicePayQuoteResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerWholesaleInvoicePayQuoteResponseToJSON(value?: GetBuyerWholesaleInvoicePayQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerWholesaleInvoicePayQuoteResponseDataToJSON(value.data),
  };
}

