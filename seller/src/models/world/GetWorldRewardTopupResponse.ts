import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldRewardTopupResponseData,
  GetWorldRewardTopupResponseDataFromJSON,
  GetWorldRewardTopupResponseDataFromJSONTyped,
  GetWorldRewardTopupResponseDataToJSON,
} from './GetWorldRewardTopupResponseData.ts';

export interface GetWorldRewardTopupResponse {
  data: GetWorldRewardTopupResponseData;
}

export function GetWorldRewardTopupResponseFromJSON(json: any): GetWorldRewardTopupResponse {
  return GetWorldRewardTopupResponseFromJSONTyped(json, false);
}

export function GetWorldRewardTopupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRewardTopupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldRewardTopupResponseDataFromJSON(json['data']),
  };
}

export function GetWorldRewardTopupResponseToJSON(value?: GetWorldRewardTopupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldRewardTopupResponseDataToJSON(value.data),
  };
}

