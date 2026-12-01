import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldWorkMineResponseData,
  GetWorldWorkMineResponseDataFromJSON,
  GetWorldWorkMineResponseDataFromJSONTyped,
  GetWorldWorkMineResponseDataToJSON,
} from './GetWorldWorkMineResponseData.ts';

export interface GetWorldWorkMineResponse {
  data: GetWorldWorkMineResponseData;
}

export function GetWorldWorkMineResponseFromJSON(json: any): GetWorldWorkMineResponse {
  return GetWorldWorkMineResponseFromJSONTyped(json, false);
}

export function GetWorldWorkMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldWorkMineResponseDataFromJSON(json['data']),
  };
}

export function GetWorldWorkMineResponseToJSON(value?: GetWorldWorkMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldWorkMineResponseDataToJSON(value.data),
  };
}

