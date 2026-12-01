import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameLeaderboardResponseData,
  GetWorldGameLeaderboardResponseDataFromJSON,
  GetWorldGameLeaderboardResponseDataFromJSONTyped,
  GetWorldGameLeaderboardResponseDataToJSON,
} from './GetWorldGameLeaderboardResponseData.ts';

export interface GetWorldGameLeaderboardResponse {
  data: GetWorldGameLeaderboardResponseData;
}

export function GetWorldGameLeaderboardResponseFromJSON(json: any): GetWorldGameLeaderboardResponse {
  return GetWorldGameLeaderboardResponseFromJSONTyped(json, false);
}

export function GetWorldGameLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameLeaderboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGameLeaderboardResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGameLeaderboardResponseToJSON(value?: GetWorldGameLeaderboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGameLeaderboardResponseDataToJSON(value.data),
  };
}

