import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorExperienceKeyRotateResponseData,
  CreateCreatorExperienceKeyRotateResponseDataFromJSON,
  CreateCreatorExperienceKeyRotateResponseDataFromJSONTyped,
  CreateCreatorExperienceKeyRotateResponseDataToJSON,
} from './CreateCreatorExperienceKeyRotateResponseData.ts';

export interface CreateCreatorExperienceKeyRotateResponse {
  data: CreateCreatorExperienceKeyRotateResponseData;
}

export function CreateCreatorExperienceKeyRotateResponseFromJSON(json: any): CreateCreatorExperienceKeyRotateResponse {
  return CreateCreatorExperienceKeyRotateResponseFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyRotateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCreatorExperienceKeyRotateResponseDataFromJSON(json['data']),
  };
}

export function CreateCreatorExperienceKeyRotateResponseToJSON(value?: CreateCreatorExperienceKeyRotateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorExperienceKeyRotateResponseDataToJSON(value.data),
  };
}

