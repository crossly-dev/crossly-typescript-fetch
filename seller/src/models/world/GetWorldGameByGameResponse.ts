import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameByGameResponseData,
  GetWorldGameByGameResponseDataFromJSON,
  GetWorldGameByGameResponseDataFromJSONTyped,
  GetWorldGameByGameResponseDataToJSON,
} from './GetWorldGameByGameResponseData.ts';

export interface GetWorldGameByGameResponse {
  data: GetWorldGameByGameResponseData;
}

export function GetWorldGameByGameResponseFromJSON(json: any): GetWorldGameByGameResponse {
  return GetWorldGameByGameResponseFromJSONTyped(json, false);
}

export function GetWorldGameByGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGameByGameResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGameByGameResponseToJSON(value?: GetWorldGameByGameResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGameByGameResponseDataToJSON(value.data),
  };
}

