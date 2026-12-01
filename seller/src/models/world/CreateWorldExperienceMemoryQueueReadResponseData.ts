import { exists, mapValues } from '../../runtime.ts';
import {
  IdResponse,
  IdResponseFromJSON,
  IdResponseFromJSONTyped,
  IdResponseToJSON,
} from '../common/IdResponse.ts';

export interface CreateWorldExperienceMemoryQueueReadResponseData {
  readId?: string | null;
  invisibleUntil?: string | null;
  items: Array<IdResponse>;
}

export function CreateWorldExperienceMemoryQueueReadResponseDataFromJSON(json: any): CreateWorldExperienceMemoryQueueReadResponseData {
  return CreateWorldExperienceMemoryQueueReadResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceMemoryQueueReadResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceMemoryQueueReadResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'readId': !exists(json, 'readId') ? undefined : json['readId'],
    'invisibleUntil': !exists(json, 'invisibleUntil') ? undefined : json['invisibleUntil'],
    'items': ((json['items'] as Array<any>).map(IdResponseFromJSON)),
  };
}

export function CreateWorldExperienceMemoryQueueReadResponseDataToJSON(value?: CreateWorldExperienceMemoryQueueReadResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'readId': value.readId,
    'invisibleUntil': value.invisibleUntil,
    'items': ((value.items as Array<any>).map(IdResponseToJSON)),
  };
}

