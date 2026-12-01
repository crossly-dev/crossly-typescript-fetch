import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceExperimentResponseData,
  GetWorldExperienceExperimentResponseDataFromJSON,
  GetWorldExperienceExperimentResponseDataFromJSONTyped,
  GetWorldExperienceExperimentResponseDataToJSON,
} from './GetWorldExperienceExperimentResponseData.ts';

export interface GetWorldExperienceExperimentResponse {
  data: GetWorldExperienceExperimentResponseData;
}

export function GetWorldExperienceExperimentResponseFromJSON(json: any): GetWorldExperienceExperimentResponse {
  return GetWorldExperienceExperimentResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceExperimentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceExperimentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceExperimentResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceExperimentResponseToJSON(value?: GetWorldExperienceExperimentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceExperimentResponseDataToJSON(value.data),
  };
}

