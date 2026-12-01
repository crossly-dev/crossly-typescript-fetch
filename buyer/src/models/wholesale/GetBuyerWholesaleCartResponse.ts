import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleCartResponseData,
  GetBuyerWholesaleCartResponseDataFromJSON,
  GetBuyerWholesaleCartResponseDataFromJSONTyped,
  GetBuyerWholesaleCartResponseDataToJSON,
} from './GetBuyerWholesaleCartResponseData.ts';

export interface GetBuyerWholesaleCartResponse {
  data: GetBuyerWholesaleCartResponseData;
}

export function GetBuyerWholesaleCartResponseFromJSON(json: any): GetBuyerWholesaleCartResponse {
  return GetBuyerWholesaleCartResponseFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerWholesaleCartResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerWholesaleCartResponseToJSON(value?: GetBuyerWholesaleCartResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerWholesaleCartResponseDataToJSON(value.data),
  };
}

