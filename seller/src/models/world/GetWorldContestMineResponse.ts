import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldContestMineResponseData,
  GetWorldContestMineResponseDataFromJSON,
  GetWorldContestMineResponseDataFromJSONTyped,
  GetWorldContestMineResponseDataToJSON,
} from './GetWorldContestMineResponseData.ts';

export interface GetWorldContestMineResponse {
  data: GetWorldContestMineResponseData;
}

export function GetWorldContestMineResponseFromJSON(json: any): GetWorldContestMineResponse {
  return GetWorldContestMineResponseFromJSONTyped(json, false);
}

export function GetWorldContestMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldContestMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldContestMineResponseDataFromJSON(json['data']),
  };
}

export function GetWorldContestMineResponseToJSON(value?: GetWorldContestMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldContestMineResponseDataToJSON(value.data),
  };
}

