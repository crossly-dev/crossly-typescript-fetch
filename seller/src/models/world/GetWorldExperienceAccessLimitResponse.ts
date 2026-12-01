import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAccessLimitResponseData,
  GetWorldExperienceAccessLimitResponseDataFromJSON,
  GetWorldExperienceAccessLimitResponseDataFromJSONTyped,
  GetWorldExperienceAccessLimitResponseDataToJSON,
} from './GetWorldExperienceAccessLimitResponseData.ts';

export interface GetWorldExperienceAccessLimitResponse {
  data: GetWorldExperienceAccessLimitResponseData;
}

export function GetWorldExperienceAccessLimitResponseFromJSON(json: any): GetWorldExperienceAccessLimitResponse {
  return GetWorldExperienceAccessLimitResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceAccessLimitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAccessLimitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceAccessLimitResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceAccessLimitResponseToJSON(value?: GetWorldExperienceAccessLimitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceAccessLimitResponseDataToJSON(value.data),
  };
}

