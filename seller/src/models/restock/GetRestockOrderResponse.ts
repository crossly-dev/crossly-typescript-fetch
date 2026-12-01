import { exists, mapValues } from '../../runtime.ts';
import {
  GetRestockOrderResponseData,
  GetRestockOrderResponseDataFromJSON,
  GetRestockOrderResponseDataFromJSONTyped,
  GetRestockOrderResponseDataToJSON,
} from './GetRestockOrderResponseData.ts';

export interface GetRestockOrderResponse {
  data: GetRestockOrderResponseData;
}

export function GetRestockOrderResponseFromJSON(json: any): GetRestockOrderResponse {
  return GetRestockOrderResponseFromJSONTyped(json, false);
}

export function GetRestockOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRestockOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetRestockOrderResponseDataFromJSON(json['data']),
  };
}

export function GetRestockOrderResponseToJSON(value?: GetRestockOrderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetRestockOrderResponseDataToJSON(value.data),
  };
}

