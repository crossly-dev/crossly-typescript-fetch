import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerWholesaleQuoteResponseData,
  BuyerWholesaleQuoteResponseDataFromJSON,
  BuyerWholesaleQuoteResponseDataFromJSONTyped,
  BuyerWholesaleQuoteResponseDataToJSON,
} from './BuyerWholesaleQuoteResponseData.ts';

export interface BuyerWholesaleQuoteResponse {
  data: BuyerWholesaleQuoteResponseData;
}

export function BuyerWholesaleQuoteResponseFromJSON(json: any): BuyerWholesaleQuoteResponse {
  return BuyerWholesaleQuoteResponseFromJSONTyped(json, false);
}

export function BuyerWholesaleQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': BuyerWholesaleQuoteResponseDataFromJSON(json['data']),
  };
}

export function BuyerWholesaleQuoteResponseToJSON(value?: BuyerWholesaleQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': BuyerWholesaleQuoteResponseDataToJSON(value.data),
  };
}

