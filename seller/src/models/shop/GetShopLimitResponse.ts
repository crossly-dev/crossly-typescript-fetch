import { exists, mapValues } from '../../runtime.ts';
import {
  GetShopLimitResponseData,
  GetShopLimitResponseDataFromJSON,
  GetShopLimitResponseDataFromJSONTyped,
  GetShopLimitResponseDataToJSON,
} from './GetShopLimitResponseData.ts';

export interface GetShopLimitResponse {
  data: GetShopLimitResponseData;
}

export function GetShopLimitResponseFromJSON(json: any): GetShopLimitResponse {
  return GetShopLimitResponseFromJSONTyped(json, false);
}

export function GetShopLimitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopLimitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetShopLimitResponseDataFromJSON(json['data']),
  };
}

export function GetShopLimitResponseToJSON(value?: GetShopLimitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetShopLimitResponseDataToJSON(value.data),
  };
}

