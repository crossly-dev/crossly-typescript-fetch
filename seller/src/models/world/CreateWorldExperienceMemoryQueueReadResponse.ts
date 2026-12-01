import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceMemoryQueueReadResponseData,
  CreateWorldExperienceMemoryQueueReadResponseDataFromJSON,
  CreateWorldExperienceMemoryQueueReadResponseDataFromJSONTyped,
  CreateWorldExperienceMemoryQueueReadResponseDataToJSON,
} from './CreateWorldExperienceMemoryQueueReadResponseData.ts';

export interface CreateWorldExperienceMemoryQueueReadResponse {
  data: CreateWorldExperienceMemoryQueueReadResponseData;
}

export function CreateWorldExperienceMemoryQueueReadResponseFromJSON(json: any): CreateWorldExperienceMemoryQueueReadResponse {
  return CreateWorldExperienceMemoryQueueReadResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceMemoryQueueReadResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceMemoryQueueReadResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceMemoryQueueReadResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceMemoryQueueReadResponseToJSON(value?: CreateWorldExperienceMemoryQueueReadResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceMemoryQueueReadResponseDataToJSON(value.data),
  };
}

