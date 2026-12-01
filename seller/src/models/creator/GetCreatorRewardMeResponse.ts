import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorRewardMeResponseData,
  GetCreatorRewardMeResponseDataFromJSON,
  GetCreatorRewardMeResponseDataFromJSONTyped,
  GetCreatorRewardMeResponseDataToJSON,
} from './GetCreatorRewardMeResponseData.ts';

export interface GetCreatorRewardMeResponse {
  data: GetCreatorRewardMeResponseData;
}

export function GetCreatorRewardMeResponseFromJSON(json: any): GetCreatorRewardMeResponse {
  return GetCreatorRewardMeResponseFromJSONTyped(json, false);
}

export function GetCreatorRewardMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorRewardMeResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorRewardMeResponseToJSON(value?: GetCreatorRewardMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorRewardMeResponseDataToJSON(value.data),
  };
}

