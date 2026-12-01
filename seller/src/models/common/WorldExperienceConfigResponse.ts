import { exists, mapValues } from '../../runtime.ts';
import {
  WorldExperienceConfigResponseData,
  WorldExperienceConfigResponseDataFromJSON,
  WorldExperienceConfigResponseDataFromJSONTyped,
  WorldExperienceConfigResponseDataToJSON,
} from './WorldExperienceConfigResponseData.ts';

export interface WorldExperienceConfigResponse {
  data: WorldExperienceConfigResponseData;
}

export function WorldExperienceConfigResponseFromJSON(json: any): WorldExperienceConfigResponse {
  return WorldExperienceConfigResponseFromJSONTyped(json, false);
}

export function WorldExperienceConfigResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceConfigResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': WorldExperienceConfigResponseDataFromJSON(json['data']),
  };
}

export function WorldExperienceConfigResponseToJSON(value?: WorldExperienceConfigResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': WorldExperienceConfigResponseDataToJSON(value.data),
  };
}

