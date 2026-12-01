import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceMessagingResponseData {
  seq: number;
  topic: string;
  bytes: number;
}

export function CreateWorldExperienceMessagingResponseDataFromJSON(json: any): CreateWorldExperienceMessagingResponseData {
  return CreateWorldExperienceMessagingResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceMessagingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceMessagingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seq': json['seq'],
    'topic': json['topic'],
    'bytes': json['bytes'],
  };
}

export function CreateWorldExperienceMessagingResponseDataToJSON(value?: CreateWorldExperienceMessagingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seq': value.seq,
    'topic': value.topic,
    'bytes': value.bytes,
  };
}

