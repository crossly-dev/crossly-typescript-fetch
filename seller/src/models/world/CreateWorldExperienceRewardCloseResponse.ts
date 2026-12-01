import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceRewardCloseResponseData,
  CreateWorldExperienceRewardCloseResponseDataFromJSON,
  CreateWorldExperienceRewardCloseResponseDataFromJSONTyped,
  CreateWorldExperienceRewardCloseResponseDataToJSON,
} from './CreateWorldExperienceRewardCloseResponseData.ts';

export interface CreateWorldExperienceRewardCloseResponse {
  data: CreateWorldExperienceRewardCloseResponseData;
}

export function CreateWorldExperienceRewardCloseResponseFromJSON(json: any): CreateWorldExperienceRewardCloseResponse {
  return CreateWorldExperienceRewardCloseResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardCloseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceRewardCloseResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceRewardCloseResponseToJSON(value?: CreateWorldExperienceRewardCloseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceRewardCloseResponseDataToJSON(value.data),
  };
}

