import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWholesaleInvoicePayLinkResponseData,
  CreateBuyerWholesaleInvoicePayLinkResponseDataFromJSON,
  CreateBuyerWholesaleInvoicePayLinkResponseDataFromJSONTyped,
  CreateBuyerWholesaleInvoicePayLinkResponseDataToJSON,
} from './CreateBuyerWholesaleInvoicePayLinkResponseData.ts';

export interface CreateBuyerWholesaleInvoicePayLinkResponse {
  data: CreateBuyerWholesaleInvoicePayLinkResponseData;
}

export function CreateBuyerWholesaleInvoicePayLinkResponseFromJSON(json: any): CreateBuyerWholesaleInvoicePayLinkResponse {
  return CreateBuyerWholesaleInvoicePayLinkResponseFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleInvoicePayLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleInvoicePayLinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWholesaleInvoicePayLinkResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWholesaleInvoicePayLinkResponseToJSON(value?: CreateBuyerWholesaleInvoicePayLinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWholesaleInvoicePayLinkResponseDataToJSON(value.data),
  };
}

