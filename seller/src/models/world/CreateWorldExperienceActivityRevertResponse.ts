import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceActivityRevertResponseData,
  CreateWorldExperienceActivityRevertResponseDataFromJSON,
  CreateWorldExperienceActivityRevertResponseDataFromJSONTyped,
  CreateWorldExperienceActivityRevertResponseDataToJSON,
} from './CreateWorldExperienceActivityRevertResponseData.ts';

export interface CreateWorldExperienceActivityRevertResponse {
  data: CreateWorldExperienceActivityRevertResponseData;
}

export function CreateWorldExperienceActivityRevertResponseFromJSON(json: any): CreateWorldExperienceActivityRevertResponse {
  return CreateWorldExperienceActivityRevertResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceActivityRevertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceActivityRevertResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceActivityRevertResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceActivityRevertResponseToJSON(value?: CreateWorldExperienceActivityRevertResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceActivityRevertResponseDataToJSON(value.data),
  };
}

