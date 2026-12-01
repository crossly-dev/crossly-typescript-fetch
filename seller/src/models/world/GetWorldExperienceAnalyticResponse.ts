import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAnalyticResponseData,
  GetWorldExperienceAnalyticResponseDataFromJSON,
  GetWorldExperienceAnalyticResponseDataFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataToJSON,
} from './GetWorldExperienceAnalyticResponseData.ts';

export interface GetWorldExperienceAnalyticResponse {
  data: GetWorldExperienceAnalyticResponseData;
}

export function GetWorldExperienceAnalyticResponseFromJSON(json: any): GetWorldExperienceAnalyticResponse {
  return GetWorldExperienceAnalyticResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceAnalyticResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceAnalyticResponseToJSON(value?: GetWorldExperienceAnalyticResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceAnalyticResponseDataToJSON(value.data),
  };
}

