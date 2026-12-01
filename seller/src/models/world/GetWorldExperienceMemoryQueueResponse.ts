import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceMemoryQueueResponseData,
  GetWorldExperienceMemoryQueueResponseDataFromJSON,
  GetWorldExperienceMemoryQueueResponseDataFromJSONTyped,
  GetWorldExperienceMemoryQueueResponseDataToJSON,
} from './GetWorldExperienceMemoryQueueResponseData.ts';

export interface GetWorldExperienceMemoryQueueResponse {
  data: GetWorldExperienceMemoryQueueResponseData;
}

export function GetWorldExperienceMemoryQueueResponseFromJSON(json: any): GetWorldExperienceMemoryQueueResponse {
  return GetWorldExperienceMemoryQueueResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceMemoryQueueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMemoryQueueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceMemoryQueueResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceMemoryQueueResponseToJSON(value?: GetWorldExperienceMemoryQueueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceMemoryQueueResponseDataToJSON(value.data),
  };
}

