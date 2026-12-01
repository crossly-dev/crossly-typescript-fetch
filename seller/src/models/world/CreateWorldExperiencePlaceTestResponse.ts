import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceTestResponseData,
  CreateWorldExperiencePlaceTestResponseDataFromJSON,
  CreateWorldExperiencePlaceTestResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceTestResponseDataToJSON,
} from './CreateWorldExperiencePlaceTestResponseData.ts';

export interface CreateWorldExperiencePlaceTestResponse {
  data: CreateWorldExperiencePlaceTestResponseData;
}

export function CreateWorldExperiencePlaceTestResponseFromJSON(json: any): CreateWorldExperiencePlaceTestResponse {
  return CreateWorldExperiencePlaceTestResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceTestResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceTestResponseToJSON(value?: CreateWorldExperiencePlaceTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceTestResponseDataToJSON(value.data),
  };
}

