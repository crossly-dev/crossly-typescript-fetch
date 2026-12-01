import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioScriptCommitResponseData,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataFromJSON,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataToJSON,
} from './CreateWorldExperiencePlaceStudioScriptCommitResponseData.ts';

export interface CreateWorldExperiencePlaceStudioScriptCommitResponse {
  data: CreateWorldExperiencePlaceStudioScriptCommitResponseData;
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioScriptCommitResponse {
  return CreateWorldExperiencePlaceStudioScriptCommitResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioScriptCommitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioScriptCommitResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseToJSON(value?: CreateWorldExperiencePlaceStudioScriptCommitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioScriptCommitResponseDataToJSON(value.data),
  };
}

