import { exists, mapValues } from '../../runtime.ts';
import {
  GetGameLeaderboardResponseData,
  GetGameLeaderboardResponseDataFromJSON,
  GetGameLeaderboardResponseDataFromJSONTyped,
  GetGameLeaderboardResponseDataToJSON,
} from './GetGameLeaderboardResponseData.ts';

export interface GetGameLeaderboardResponse {
  data: GetGameLeaderboardResponseData;
}

export function GetGameLeaderboardResponseFromJSON(json: any): GetGameLeaderboardResponse {
  return GetGameLeaderboardResponseFromJSONTyped(json, false);
}

export function GetGameLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameLeaderboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetGameLeaderboardResponseDataFromJSON(json['data']),
  };
}

export function GetGameLeaderboardResponseToJSON(value?: GetGameLeaderboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetGameLeaderboardResponseDataToJSON(value.data),
  };
}

