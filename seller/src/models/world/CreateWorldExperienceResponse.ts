import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceResponseData,
  CreateWorldExperienceResponseDataFromJSON,
  CreateWorldExperienceResponseDataFromJSONTyped,
  CreateWorldExperienceResponseDataToJSON,
} from './CreateWorldExperienceResponseData.ts';

export interface CreateWorldExperienceResponse {
  data: CreateWorldExperienceResponseData;
}

export function CreateWorldExperienceResponseFromJSON(json: any): CreateWorldExperienceResponse {
  return CreateWorldExperienceResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceResponseToJSON(value?: CreateWorldExperienceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceResponseDataToJSON(value.data),
  };
}

