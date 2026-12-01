import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceCollabScriptCommitResponseData,
  CreateWorldExperiencePlaceCollabScriptCommitResponseDataFromJSON,
  CreateWorldExperiencePlaceCollabScriptCommitResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceCollabScriptCommitResponseDataToJSON,
} from './CreateWorldExperiencePlaceCollabScriptCommitResponseData.ts';

export interface CreateWorldExperiencePlaceCollabScriptCommitResponse {
  data: CreateWorldExperiencePlaceCollabScriptCommitResponseData;
}

export function CreateWorldExperiencePlaceCollabScriptCommitResponseFromJSON(json: any): CreateWorldExperiencePlaceCollabScriptCommitResponse {
  return CreateWorldExperiencePlaceCollabScriptCommitResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabScriptCommitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabScriptCommitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceCollabScriptCommitResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceCollabScriptCommitResponseToJSON(value?: CreateWorldExperiencePlaceCollabScriptCommitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceCollabScriptCommitResponseDataToJSON(value.data),
  };
}

