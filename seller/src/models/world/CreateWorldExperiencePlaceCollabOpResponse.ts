import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceCollabOpResponseData,
  CreateWorldExperiencePlaceCollabOpResponseDataFromJSON,
  CreateWorldExperiencePlaceCollabOpResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceCollabOpResponseDataToJSON,
} from './CreateWorldExperiencePlaceCollabOpResponseData.ts';

export interface CreateWorldExperiencePlaceCollabOpResponse {
  data: CreateWorldExperiencePlaceCollabOpResponseData;
}

export function CreateWorldExperiencePlaceCollabOpResponseFromJSON(json: any): CreateWorldExperiencePlaceCollabOpResponse {
  return CreateWorldExperiencePlaceCollabOpResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabOpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabOpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceCollabOpResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceCollabOpResponseToJSON(value?: CreateWorldExperiencePlaceCollabOpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceCollabOpResponseDataToJSON(value.data),
  };
}

