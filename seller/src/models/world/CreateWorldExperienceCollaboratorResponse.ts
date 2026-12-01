import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceCollaboratorResponseData,
  CreateWorldExperienceCollaboratorResponseDataFromJSON,
  CreateWorldExperienceCollaboratorResponseDataFromJSONTyped,
  CreateWorldExperienceCollaboratorResponseDataToJSON,
} from './CreateWorldExperienceCollaboratorResponseData.ts';

export interface CreateWorldExperienceCollaboratorResponse {
  data: CreateWorldExperienceCollaboratorResponseData;
}

export function CreateWorldExperienceCollaboratorResponseFromJSON(json: any): CreateWorldExperienceCollaboratorResponse {
  return CreateWorldExperienceCollaboratorResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceCollaboratorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceCollaboratorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceCollaboratorResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceCollaboratorResponseToJSON(value?: CreateWorldExperienceCollaboratorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceCollaboratorResponseDataToJSON(value.data),
  };
}

