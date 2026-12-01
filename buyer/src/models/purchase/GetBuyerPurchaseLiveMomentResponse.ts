import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPurchaseLiveMomentResponseData,
  GetBuyerPurchaseLiveMomentResponseDataFromJSON,
  GetBuyerPurchaseLiveMomentResponseDataFromJSONTyped,
  GetBuyerPurchaseLiveMomentResponseDataToJSON,
} from './GetBuyerPurchaseLiveMomentResponseData.ts';

export interface GetBuyerPurchaseLiveMomentResponse {
  data?: GetBuyerPurchaseLiveMomentResponseData | null;
}

export function GetBuyerPurchaseLiveMomentResponseFromJSON(json: any): GetBuyerPurchaseLiveMomentResponse {
  return GetBuyerPurchaseLiveMomentResponseFromJSONTyped(json, false);
}

export function GetBuyerPurchaseLiveMomentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseLiveMomentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerPurchaseLiveMomentResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerPurchaseLiveMomentResponseToJSON(value?: GetBuyerPurchaseLiveMomentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerPurchaseLiveMomentResponseDataToJSON(value.data),
  };
}

