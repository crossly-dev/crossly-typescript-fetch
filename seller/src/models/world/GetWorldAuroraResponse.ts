import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAuroraResponseData,
  GetWorldAuroraResponseDataFromJSON,
  GetWorldAuroraResponseDataFromJSONTyped,
  GetWorldAuroraResponseDataToJSON,
} from './GetWorldAuroraResponseData.ts';

export interface GetWorldAuroraResponse {
  data: GetWorldAuroraResponseData;
}

export function GetWorldAuroraResponseFromJSON(json: any): GetWorldAuroraResponse {
  return GetWorldAuroraResponseFromJSONTyped(json, false);
}

export function GetWorldAuroraResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAuroraResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldAuroraResponseDataFromJSON(json['data']),
  };
}

export function GetWorldAuroraResponseToJSON(value?: GetWorldAuroraResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldAuroraResponseDataToJSON(value.data),
  };
}

