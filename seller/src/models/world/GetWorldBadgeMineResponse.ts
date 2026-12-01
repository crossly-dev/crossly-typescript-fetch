import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldBadgeMineResponseData,
  GetWorldBadgeMineResponseDataFromJSON,
  GetWorldBadgeMineResponseDataFromJSONTyped,
  GetWorldBadgeMineResponseDataToJSON,
} from './GetWorldBadgeMineResponseData.ts';

export interface GetWorldBadgeMineResponse {
  data: GetWorldBadgeMineResponseData;
}

export function GetWorldBadgeMineResponseFromJSON(json: any): GetWorldBadgeMineResponse {
  return GetWorldBadgeMineResponseFromJSONTyped(json, false);
}

export function GetWorldBadgeMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldBadgeMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldBadgeMineResponseDataFromJSON(json['data']),
  };
}

export function GetWorldBadgeMineResponseToJSON(value?: GetWorldBadgeMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldBadgeMineResponseDataToJSON(value.data),
  };
}

