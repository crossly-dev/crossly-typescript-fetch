import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceDataUsageResponseData,
  GetWorldExperienceDataUsageResponseDataFromJSON,
  GetWorldExperienceDataUsageResponseDataFromJSONTyped,
  GetWorldExperienceDataUsageResponseDataToJSON,
} from './GetWorldExperienceDataUsageResponseData.ts';

export interface GetWorldExperienceDataUsageResponse {
  data: GetWorldExperienceDataUsageResponseData;
}

export function GetWorldExperienceDataUsageResponseFromJSON(json: any): GetWorldExperienceDataUsageResponse {
  return GetWorldExperienceDataUsageResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceDataUsageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDataUsageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceDataUsageResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceDataUsageResponseToJSON(value?: GetWorldExperienceDataUsageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceDataUsageResponseDataToJSON(value.data),
  };
}

