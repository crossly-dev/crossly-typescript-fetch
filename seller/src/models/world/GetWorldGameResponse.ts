import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameResponseData,
  GetWorldGameResponseDataFromJSON,
  GetWorldGameResponseDataFromJSONTyped,
  GetWorldGameResponseDataToJSON,
} from './GetWorldGameResponseData.ts';

export interface GetWorldGameResponse {
  data: GetWorldGameResponseData;
}

export function GetWorldGameResponseFromJSON(json: any): GetWorldGameResponse {
  return GetWorldGameResponseFromJSONTyped(json, false);
}

export function GetWorldGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGameResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGameResponseToJSON(value?: GetWorldGameResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGameResponseDataToJSON(value.data),
  };
}

