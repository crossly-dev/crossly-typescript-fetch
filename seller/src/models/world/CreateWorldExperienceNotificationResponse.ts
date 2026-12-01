import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceNotificationResponseData,
  CreateWorldExperienceNotificationResponseDataFromJSON,
  CreateWorldExperienceNotificationResponseDataFromJSONTyped,
  CreateWorldExperienceNotificationResponseDataToJSON,
} from './CreateWorldExperienceNotificationResponseData.ts';

export interface CreateWorldExperienceNotificationResponse {
  data: CreateWorldExperienceNotificationResponseData;
}

export function CreateWorldExperienceNotificationResponseFromJSON(json: any): CreateWorldExperienceNotificationResponse {
  return CreateWorldExperienceNotificationResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceNotificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceNotificationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceNotificationResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceNotificationResponseToJSON(value?: CreateWorldExperienceNotificationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceNotificationResponseDataToJSON(value.data),
  };
}

