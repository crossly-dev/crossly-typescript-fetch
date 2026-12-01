import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerSellerTrustResponseData,
  GetBuyerSellerTrustResponseDataFromJSON,
  GetBuyerSellerTrustResponseDataFromJSONTyped,
  GetBuyerSellerTrustResponseDataToJSON,
} from './GetBuyerSellerTrustResponseData.ts';

export interface GetBuyerSellerTrustResponse {
  data: GetBuyerSellerTrustResponseData;
}

export function GetBuyerSellerTrustResponseFromJSON(json: any): GetBuyerSellerTrustResponse {
  return GetBuyerSellerTrustResponseFromJSONTyped(json, false);
}

export function GetBuyerSellerTrustResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerTrustResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerSellerTrustResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerSellerTrustResponseToJSON(value?: GetBuyerSellerTrustResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerSellerTrustResponseDataToJSON(value.data),
  };
}

