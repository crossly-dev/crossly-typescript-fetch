import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceMessagingResponseData,
  CreateWorldExperienceMessagingResponseDataFromJSON,
  CreateWorldExperienceMessagingResponseDataFromJSONTyped,
  CreateWorldExperienceMessagingResponseDataToJSON,
} from './CreateWorldExperienceMessagingResponseData.ts';

export interface CreateWorldExperienceMessagingResponse {
  data: CreateWorldExperienceMessagingResponseData;
}

export function CreateWorldExperienceMessagingResponseFromJSON(json: any): CreateWorldExperienceMessagingResponse {
  return CreateWorldExperienceMessagingResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceMessagingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceMessagingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceMessagingResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceMessagingResponseToJSON(value?: CreateWorldExperienceMessagingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceMessagingResponseDataToJSON(value.data),
  };
}

