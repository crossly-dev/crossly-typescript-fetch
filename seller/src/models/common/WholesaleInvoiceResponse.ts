import { exists, mapValues } from '../../runtime.ts';
import {
  WholesaleInvoiceResponseData,
  WholesaleInvoiceResponseDataFromJSON,
  WholesaleInvoiceResponseDataFromJSONTyped,
  WholesaleInvoiceResponseDataToJSON,
} from './WholesaleInvoiceResponseData.ts';

export interface WholesaleInvoiceResponse {
  data: WholesaleInvoiceResponseData;
}

export function WholesaleInvoiceResponseFromJSON(json: any): WholesaleInvoiceResponse {
  return WholesaleInvoiceResponseFromJSONTyped(json, false);
}

export function WholesaleInvoiceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': WholesaleInvoiceResponseDataFromJSON(json['data']),
  };
}

export function WholesaleInvoiceResponseToJSON(value?: WholesaleInvoiceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': WholesaleInvoiceResponseDataToJSON(value.data),
  };
}

