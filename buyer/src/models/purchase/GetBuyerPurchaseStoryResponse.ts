import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPurchaseStoryResponseData,
  GetBuyerPurchaseStoryResponseDataFromJSON,
  GetBuyerPurchaseStoryResponseDataFromJSONTyped,
  GetBuyerPurchaseStoryResponseDataToJSON,
} from './GetBuyerPurchaseStoryResponseData.ts';

export interface GetBuyerPurchaseStoryResponse {
  data?: GetBuyerPurchaseStoryResponseData | null;
}

export function GetBuyerPurchaseStoryResponseFromJSON(json: any): GetBuyerPurchaseStoryResponse {
  return GetBuyerPurchaseStoryResponseFromJSONTyped(json, false);
}

export function GetBuyerPurchaseStoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseStoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerPurchaseStoryResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerPurchaseStoryResponseToJSON(value?: GetBuyerPurchaseStoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerPurchaseStoryResponseDataToJSON(value.data),
  };
}

