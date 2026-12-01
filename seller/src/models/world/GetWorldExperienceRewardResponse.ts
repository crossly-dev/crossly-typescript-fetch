import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceRewardResponseData,
  GetWorldExperienceRewardResponseDataFromJSON,
  GetWorldExperienceRewardResponseDataFromJSONTyped,
  GetWorldExperienceRewardResponseDataToJSON,
} from './GetWorldExperienceRewardResponseData.ts';

export interface GetWorldExperienceRewardResponse {
  data: GetWorldExperienceRewardResponseData;
}

export function GetWorldExperienceRewardResponseFromJSON(json: any): GetWorldExperienceRewardResponse {
  return GetWorldExperienceRewardResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceRewardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRewardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceRewardResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceRewardResponseToJSON(value?: GetWorldExperienceRewardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceRewardResponseDataToJSON(value.data),
  };
}

