import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleInvoiceSendResponseData,
  CreateWholesaleInvoiceSendResponseDataFromJSON,
  CreateWholesaleInvoiceSendResponseDataFromJSONTyped,
  CreateWholesaleInvoiceSendResponseDataToJSON,
} from './CreateWholesaleInvoiceSendResponseData.ts';

export interface CreateWholesaleInvoiceSendResponse {
  data: CreateWholesaleInvoiceSendResponseData;
}

export function CreateWholesaleInvoiceSendResponseFromJSON(json: any): CreateWholesaleInvoiceSendResponse {
  return CreateWholesaleInvoiceSendResponseFromJSONTyped(json, false);
}

export function CreateWholesaleInvoiceSendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceSendResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleInvoiceSendResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleInvoiceSendResponseToJSON(value?: CreateWholesaleInvoiceSendResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleInvoiceSendResponseDataToJSON(value.data),
  };
}

