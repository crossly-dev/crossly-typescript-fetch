import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerMarketPurchaseOptionResponseData,
  GetBuyerMarketPurchaseOptionResponseDataFromJSON,
  GetBuyerMarketPurchaseOptionResponseDataFromJSONTyped,
  GetBuyerMarketPurchaseOptionResponseDataToJSON,
} from './GetBuyerMarketPurchaseOptionResponseData.ts';

export interface GetBuyerMarketPurchaseOptionResponse {
  data: GetBuyerMarketPurchaseOptionResponseData;
}

export function GetBuyerMarketPurchaseOptionResponseFromJSON(json: any): GetBuyerMarketPurchaseOptionResponse {
  return GetBuyerMarketPurchaseOptionResponseFromJSONTyped(json, false);
}

export function GetBuyerMarketPurchaseOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerMarketPurchaseOptionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerMarketPurchaseOptionResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerMarketPurchaseOptionResponseToJSON(value?: GetBuyerMarketPurchaseOptionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerMarketPurchaseOptionResponseDataToJSON(value.data),
  };
}

