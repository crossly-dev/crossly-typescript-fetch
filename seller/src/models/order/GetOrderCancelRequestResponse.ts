import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderCancelRequestResponseData,
  GetOrderCancelRequestResponseDataFromJSON,
  GetOrderCancelRequestResponseDataFromJSONTyped,
  GetOrderCancelRequestResponseDataToJSON,
} from './GetOrderCancelRequestResponseData.ts';

export interface GetOrderCancelRequestResponse {
  data?: GetOrderCancelRequestResponseData | null;
}

export function GetOrderCancelRequestResponseFromJSON(json: any): GetOrderCancelRequestResponse {
  return GetOrderCancelRequestResponseFromJSONTyped(json, false);
}

export function GetOrderCancelRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderCancelRequestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetOrderCancelRequestResponseDataFromJSON(json['data']),
  };
}

export function GetOrderCancelRequestResponseToJSON(value?: GetOrderCancelRequestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetOrderCancelRequestResponseDataToJSON(value.data),
  };
}

