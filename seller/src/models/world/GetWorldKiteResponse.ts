import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldKiteResponseData,
  GetWorldKiteResponseDataFromJSON,
  GetWorldKiteResponseDataFromJSONTyped,
  GetWorldKiteResponseDataToJSON,
} from './GetWorldKiteResponseData.ts';

export interface GetWorldKiteResponse {
  data: GetWorldKiteResponseData;
}

export function GetWorldKiteResponseFromJSON(json: any): GetWorldKiteResponse {
  return GetWorldKiteResponseFromJSONTyped(json, false);
}

export function GetWorldKiteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldKiteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldKiteResponseDataFromJSON(json['data']),
  };
}

export function GetWorldKiteResponseToJSON(value?: GetWorldKiteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldKiteResponseDataToJSON(value.data),
  };
}

