import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldTrialMineResponseData,
  GetWorldTrialMineResponseDataFromJSON,
  GetWorldTrialMineResponseDataFromJSONTyped,
  GetWorldTrialMineResponseDataToJSON,
} from './GetWorldTrialMineResponseData.ts';

export interface GetWorldTrialMineResponse {
  data: GetWorldTrialMineResponseData;
}

export function GetWorldTrialMineResponseFromJSON(json: any): GetWorldTrialMineResponse {
  return GetWorldTrialMineResponseFromJSONTyped(json, false);
}

export function GetWorldTrialMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldTrialMineResponseDataFromJSON(json['data']),
  };
}

export function GetWorldTrialMineResponseToJSON(value?: GetWorldTrialMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldTrialMineResponseDataToJSON(value.data),
  };
}

