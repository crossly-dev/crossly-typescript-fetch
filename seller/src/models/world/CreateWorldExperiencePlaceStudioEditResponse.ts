import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioEditResponseData,
  CreateWorldExperiencePlaceStudioEditResponseDataFromJSON,
  CreateWorldExperiencePlaceStudioEditResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceStudioEditResponseDataToJSON,
} from './CreateWorldExperiencePlaceStudioEditResponseData.ts';

export interface CreateWorldExperiencePlaceStudioEditResponse {
  data: CreateWorldExperiencePlaceStudioEditResponseData;
}

export function CreateWorldExperiencePlaceStudioEditResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioEditResponse {
  return CreateWorldExperiencePlaceStudioEditResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioEditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioEditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioEditResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceStudioEditResponseToJSON(value?: CreateWorldExperiencePlaceStudioEditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioEditResponseDataToJSON(value.data),
  };
}

