import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceCollabSaveResponseData,
  CreateWorldExperiencePlaceCollabSaveResponseDataFromJSON,
  CreateWorldExperiencePlaceCollabSaveResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceCollabSaveResponseDataToJSON,
} from './CreateWorldExperiencePlaceCollabSaveResponseData.ts';

export interface CreateWorldExperiencePlaceCollabSaveResponse {
  data: CreateWorldExperiencePlaceCollabSaveResponseData;
}

export function CreateWorldExperiencePlaceCollabSaveResponseFromJSON(json: any): CreateWorldExperiencePlaceCollabSaveResponse {
  return CreateWorldExperiencePlaceCollabSaveResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabSaveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabSaveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceCollabSaveResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceCollabSaveResponseToJSON(value?: CreateWorldExperiencePlaceCollabSaveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceCollabSaveResponseDataToJSON(value.data),
  };
}

