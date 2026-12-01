import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPurchaseReturnResponseData,
  GetBuyerPurchaseReturnResponseDataFromJSON,
  GetBuyerPurchaseReturnResponseDataFromJSONTyped,
  GetBuyerPurchaseReturnResponseDataToJSON,
} from './GetBuyerPurchaseReturnResponseData.ts';

export interface GetBuyerPurchaseReturnResponse {
  data: GetBuyerPurchaseReturnResponseData;
}

export function GetBuyerPurchaseReturnResponseFromJSON(json: any): GetBuyerPurchaseReturnResponse {
  return GetBuyerPurchaseReturnResponseFromJSONTyped(json, false);
}

export function GetBuyerPurchaseReturnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseReturnResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerPurchaseReturnResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerPurchaseReturnResponseToJSON(value?: GetBuyerPurchaseReturnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerPurchaseReturnResponseDataToJSON(value.data),
  };
}

