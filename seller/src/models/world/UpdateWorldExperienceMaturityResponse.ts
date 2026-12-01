import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceMaturityResponseData,
  UpdateWorldExperienceMaturityResponseDataFromJSON,
  UpdateWorldExperienceMaturityResponseDataFromJSONTyped,
  UpdateWorldExperienceMaturityResponseDataToJSON,
} from './UpdateWorldExperienceMaturityResponseData.ts';

export interface UpdateWorldExperienceMaturityResponse {
  data: UpdateWorldExperienceMaturityResponseData;
}

export function UpdateWorldExperienceMaturityResponseFromJSON(json: any): UpdateWorldExperienceMaturityResponse {
  return UpdateWorldExperienceMaturityResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperienceMaturityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceMaturityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperienceMaturityResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldExperienceMaturityResponseToJSON(value?: UpdateWorldExperienceMaturityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperienceMaturityResponseDataToJSON(value.data),
  };
}

