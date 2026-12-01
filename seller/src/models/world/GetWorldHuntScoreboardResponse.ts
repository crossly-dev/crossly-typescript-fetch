import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHuntScoreboardResponseData,
  GetWorldHuntScoreboardResponseDataFromJSON,
  GetWorldHuntScoreboardResponseDataFromJSONTyped,
  GetWorldHuntScoreboardResponseDataToJSON,
} from './GetWorldHuntScoreboardResponseData.ts';

export interface GetWorldHuntScoreboardResponse {
  data: GetWorldHuntScoreboardResponseData;
}

export function GetWorldHuntScoreboardResponseFromJSON(json: any): GetWorldHuntScoreboardResponse {
  return GetWorldHuntScoreboardResponseFromJSONTyped(json, false);
}

export function GetWorldHuntScoreboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntScoreboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldHuntScoreboardResponseDataFromJSON(json['data']),
  };
}

export function GetWorldHuntScoreboardResponseToJSON(value?: GetWorldHuntScoreboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldHuntScoreboardResponseDataToJSON(value.data),
  };
}

