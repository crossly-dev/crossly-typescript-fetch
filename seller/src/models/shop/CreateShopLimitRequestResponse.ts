import { exists, mapValues } from '../../runtime.ts';
import {
  CreateShopLimitRequestResponseData,
  CreateShopLimitRequestResponseDataFromJSON,
  CreateShopLimitRequestResponseDataFromJSONTyped,
  CreateShopLimitRequestResponseDataToJSON,
} from './CreateShopLimitRequestResponseData.ts';

export interface CreateShopLimitRequestResponse {
  data: CreateShopLimitRequestResponseData;
}

export function CreateShopLimitRequestResponseFromJSON(json: any): CreateShopLimitRequestResponse {
  return CreateShopLimitRequestResponseFromJSONTyped(json, false);
}

export function CreateShopLimitRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShopLimitRequestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateShopLimitRequestResponseDataFromJSON(json['data']),
  };
}

export function CreateShopLimitRequestResponseToJSON(value?: CreateShopLimitRequestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateShopLimitRequestResponseDataToJSON(value.data),
  };
}

