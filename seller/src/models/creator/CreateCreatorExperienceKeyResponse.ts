import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorExperienceKeyResponseData,
  CreateCreatorExperienceKeyResponseDataFromJSON,
  CreateCreatorExperienceKeyResponseDataFromJSONTyped,
  CreateCreatorExperienceKeyResponseDataToJSON,
} from './CreateCreatorExperienceKeyResponseData.ts';

export interface CreateCreatorExperienceKeyResponse {
  data: CreateCreatorExperienceKeyResponseData;
}

export function CreateCreatorExperienceKeyResponseFromJSON(json: any): CreateCreatorExperienceKeyResponse {
  return CreateCreatorExperienceKeyResponseFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCreatorExperienceKeyResponseDataFromJSON(json['data']),
  };
}

export function CreateCreatorExperienceKeyResponseToJSON(value?: CreateCreatorExperienceKeyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorExperienceKeyResponseDataToJSON(value.data),
  };
}

