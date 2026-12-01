import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBuyerWholesaleCartPoResponseData,
  UpdateBuyerWholesaleCartPoResponseDataFromJSON,
  UpdateBuyerWholesaleCartPoResponseDataFromJSONTyped,
  UpdateBuyerWholesaleCartPoResponseDataToJSON,
} from './UpdateBuyerWholesaleCartPoResponseData.ts';

export interface UpdateBuyerWholesaleCartPoResponse {
  data: UpdateBuyerWholesaleCartPoResponseData;
}

export function UpdateBuyerWholesaleCartPoResponseFromJSON(json: any): UpdateBuyerWholesaleCartPoResponse {
  return UpdateBuyerWholesaleCartPoResponseFromJSONTyped(json, false);
}

export function UpdateBuyerWholesaleCartPoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWholesaleCartPoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateBuyerWholesaleCartPoResponseDataFromJSON(json['data']),
  };
}

export function UpdateBuyerWholesaleCartPoResponseToJSON(value?: UpdateBuyerWholesaleCartPoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateBuyerWholesaleCartPoResponseDataToJSON(value.data),
  };
}

