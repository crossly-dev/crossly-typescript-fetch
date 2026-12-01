import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldTrialLeaderboardResponseData,
  GetWorldTrialLeaderboardResponseDataFromJSON,
  GetWorldTrialLeaderboardResponseDataFromJSONTyped,
  GetWorldTrialLeaderboardResponseDataToJSON,
} from './GetWorldTrialLeaderboardResponseData.ts';

export interface GetWorldTrialLeaderboardResponse {
  data: GetWorldTrialLeaderboardResponseData;
}

export function GetWorldTrialLeaderboardResponseFromJSON(json: any): GetWorldTrialLeaderboardResponse {
  return GetWorldTrialLeaderboardResponseFromJSONTyped(json, false);
}

export function GetWorldTrialLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialLeaderboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldTrialLeaderboardResponseDataFromJSON(json['data']),
  };
}

export function GetWorldTrialLeaderboardResponseToJSON(value?: GetWorldTrialLeaderboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldTrialLeaderboardResponseDataToJSON(value.data),
  };
}

