import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameMineResponseData,
  GetWorldGameMineResponseDataFromJSON,
  GetWorldGameMineResponseDataFromJSONTyped,
  GetWorldGameMineResponseDataToJSON,
} from './GetWorldGameMineResponseData.ts';

export interface GetWorldGameMineResponse {
  data: GetWorldGameMineResponseData;
}

export function GetWorldGameMineResponseFromJSON(json: any): GetWorldGameMineResponse {
  return GetWorldGameMineResponseFromJSONTyped(json, false);
}

export function GetWorldGameMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGameMineResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGameMineResponseToJSON(value?: GetWorldGameMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGameMineResponseDataToJSON(value.data),
  };
}

