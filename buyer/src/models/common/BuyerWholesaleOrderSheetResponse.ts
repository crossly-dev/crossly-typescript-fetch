import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerWholesaleOrderSheetResponseData,
  BuyerWholesaleOrderSheetResponseDataFromJSON,
  BuyerWholesaleOrderSheetResponseDataFromJSONTyped,
  BuyerWholesaleOrderSheetResponseDataToJSON,
} from './BuyerWholesaleOrderSheetResponseData.ts';

export interface BuyerWholesaleOrderSheetResponse {
  data: BuyerWholesaleOrderSheetResponseData;
}

export function BuyerWholesaleOrderSheetResponseFromJSON(json: any): BuyerWholesaleOrderSheetResponse {
  return BuyerWholesaleOrderSheetResponseFromJSONTyped(json, false);
}

export function BuyerWholesaleOrderSheetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleOrderSheetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': BuyerWholesaleOrderSheetResponseDataFromJSON(json['data']),
  };
}

export function BuyerWholesaleOrderSheetResponseToJSON(value?: BuyerWholesaleOrderSheetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': BuyerWholesaleOrderSheetResponseDataToJSON(value.data),
  };
}

