import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWholesaleQuoteAcceptResponseData,
  CreateBuyerWholesaleQuoteAcceptResponseDataFromJSON,
  CreateBuyerWholesaleQuoteAcceptResponseDataFromJSONTyped,
  CreateBuyerWholesaleQuoteAcceptResponseDataToJSON,
} from './CreateBuyerWholesaleQuoteAcceptResponseData.ts';

export interface CreateBuyerWholesaleQuoteAcceptResponse {
  data: CreateBuyerWholesaleQuoteAcceptResponseData;
}

export function CreateBuyerWholesaleQuoteAcceptResponseFromJSON(json: any): CreateBuyerWholesaleQuoteAcceptResponse {
  return CreateBuyerWholesaleQuoteAcceptResponseFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleQuoteAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleQuoteAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWholesaleQuoteAcceptResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWholesaleQuoteAcceptResponseToJSON(value?: CreateBuyerWholesaleQuoteAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWholesaleQuoteAcceptResponseDataToJSON(value.data),
  };
}

