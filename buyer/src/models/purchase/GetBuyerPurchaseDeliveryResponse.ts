import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPurchaseDeliveryResponseData,
  GetBuyerPurchaseDeliveryResponseDataFromJSON,
  GetBuyerPurchaseDeliveryResponseDataFromJSONTyped,
  GetBuyerPurchaseDeliveryResponseDataToJSON,
} from './GetBuyerPurchaseDeliveryResponseData.ts';

export interface GetBuyerPurchaseDeliveryResponse {
  data: GetBuyerPurchaseDeliveryResponseData;
}

export function GetBuyerPurchaseDeliveryResponseFromJSON(json: any): GetBuyerPurchaseDeliveryResponse {
  return GetBuyerPurchaseDeliveryResponseFromJSONTyped(json, false);
}

export function GetBuyerPurchaseDeliveryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseDeliveryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerPurchaseDeliveryResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerPurchaseDeliveryResponseToJSON(value?: GetBuyerPurchaseDeliveryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerPurchaseDeliveryResponseDataToJSON(value.data),
  };
}

