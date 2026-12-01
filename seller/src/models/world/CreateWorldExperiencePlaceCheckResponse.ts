import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceCheckResponseData,
  CreateWorldExperiencePlaceCheckResponseDataFromJSON,
  CreateWorldExperiencePlaceCheckResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceCheckResponseDataToJSON,
} from './CreateWorldExperiencePlaceCheckResponseData.ts';

export interface CreateWorldExperiencePlaceCheckResponse {
  data: CreateWorldExperiencePlaceCheckResponseData;
}

export function CreateWorldExperiencePlaceCheckResponseFromJSON(json: any): CreateWorldExperiencePlaceCheckResponse {
  return CreateWorldExperiencePlaceCheckResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceCheckResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceCheckResponseToJSON(value?: CreateWorldExperiencePlaceCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceCheckResponseDataToJSON(value.data),
  };
}

