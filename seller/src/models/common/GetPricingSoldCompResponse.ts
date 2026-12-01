import { exists, mapValues } from '../../runtime.ts';
import {
  GetPricingSoldCompResponseData,
  GetPricingSoldCompResponseDataFromJSON,
  GetPricingSoldCompResponseDataFromJSONTyped,
  GetPricingSoldCompResponseDataToJSON,
} from './GetPricingSoldCompResponseData.ts';

export interface GetPricingSoldCompResponse {
  data: GetPricingSoldCompResponseData;
}

export function GetPricingSoldCompResponseFromJSON(json: any): GetPricingSoldCompResponse {
  return GetPricingSoldCompResponseFromJSONTyped(json, false);
}

export function GetPricingSoldCompResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPricingSoldCompResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPricingSoldCompResponseDataFromJSON(json['data']),
  };
}

export function GetPricingSoldCompResponseToJSON(value?: GetPricingSoldCompResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPricingSoldCompResponseDataToJSON(value.data),
  };
}

