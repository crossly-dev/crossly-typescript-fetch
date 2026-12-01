import { exists, mapValues } from '../../runtime.ts';
import {
  WorldExperienceLocalizationResponseData,
  WorldExperienceLocalizationResponseDataFromJSON,
  WorldExperienceLocalizationResponseDataFromJSONTyped,
  WorldExperienceLocalizationResponseDataToJSON,
} from './WorldExperienceLocalizationResponseData.ts';

export interface WorldExperienceLocalizationResponse {
  data: WorldExperienceLocalizationResponseData;
}

export function WorldExperienceLocalizationResponseFromJSON(json: any): WorldExperienceLocalizationResponse {
  return WorldExperienceLocalizationResponseFromJSONTyped(json, false);
}

export function WorldExperienceLocalizationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceLocalizationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': WorldExperienceLocalizationResponseDataFromJSON(json['data']),
  };
}

export function WorldExperienceLocalizationResponseToJSON(value?: WorldExperienceLocalizationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': WorldExperienceLocalizationResponseDataToJSON(value.data),
  };
}

