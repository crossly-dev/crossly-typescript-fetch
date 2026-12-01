import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldControlResponseData,
  GetWorldControlResponseDataFromJSON,
  GetWorldControlResponseDataFromJSONTyped,
  GetWorldControlResponseDataToJSON,
} from './GetWorldControlResponseData.ts';

export interface GetWorldControlResponse {
  data: GetWorldControlResponseData;
}

export function GetWorldControlResponseFromJSON(json: any): GetWorldControlResponse {
  return GetWorldControlResponseFromJSONTyped(json, false);
}

export function GetWorldControlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldControlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldControlResponseDataFromJSON(json['data']),
  };
}

export function GetWorldControlResponseToJSON(value?: GetWorldControlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldControlResponseDataToJSON(value.data),
  };
}

