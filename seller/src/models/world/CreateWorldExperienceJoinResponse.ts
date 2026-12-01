import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceJoinResponseData,
  CreateWorldExperienceJoinResponseDataFromJSON,
  CreateWorldExperienceJoinResponseDataFromJSONTyped,
  CreateWorldExperienceJoinResponseDataToJSON,
} from './CreateWorldExperienceJoinResponseData.ts';

export interface CreateWorldExperienceJoinResponse {
  data: CreateWorldExperienceJoinResponseData;
}

export function CreateWorldExperienceJoinResponseFromJSON(json: any): CreateWorldExperienceJoinResponse {
  return CreateWorldExperienceJoinResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceJoinResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceJoinResponseToJSON(value?: CreateWorldExperienceJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceJoinResponseDataToJSON(value.data),
  };
}

