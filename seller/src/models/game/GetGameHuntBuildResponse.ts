import { exists, mapValues } from '../../runtime.ts';
import {
  GetGameHuntBuildResponseData,
  GetGameHuntBuildResponseDataFromJSON,
  GetGameHuntBuildResponseDataFromJSONTyped,
  GetGameHuntBuildResponseDataToJSON,
} from './GetGameHuntBuildResponseData.ts';

export interface GetGameHuntBuildResponse {
  data: GetGameHuntBuildResponseData;
}

export function GetGameHuntBuildResponseFromJSON(json: any): GetGameHuntBuildResponse {
  return GetGameHuntBuildResponseFromJSONTyped(json, false);
}

export function GetGameHuntBuildResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetGameHuntBuildResponseDataFromJSON(json['data']),
  };
}

export function GetGameHuntBuildResponseToJSON(value?: GetGameHuntBuildResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetGameHuntBuildResponseDataToJSON(value.data),
  };
}

