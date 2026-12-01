import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleReserveResponseData,
  GetWholesaleReserveResponseDataFromJSON,
  GetWholesaleReserveResponseDataFromJSONTyped,
  GetWholesaleReserveResponseDataToJSON,
} from './GetWholesaleReserveResponseData.ts';

export interface GetWholesaleReserveResponse {
  data: GetWholesaleReserveResponseData;
}

export function GetWholesaleReserveResponseFromJSON(json: any): GetWholesaleReserveResponse {
  return GetWholesaleReserveResponseFromJSONTyped(json, false);
}

export function GetWholesaleReserveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleReserveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleReserveResponseDataFromJSON(json['data']),
  };
}

export function GetWholesaleReserveResponseToJSON(value?: GetWholesaleReserveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleReserveResponseDataToJSON(value.data),
  };
}

