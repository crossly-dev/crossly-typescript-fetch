import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPartyChatRequest {
  text: string;
}

export function CreateWorldPartyChatRequestFromJSON(json: any): CreateWorldPartyChatRequest {
  return CreateWorldPartyChatRequestFromJSONTyped(json, false);
}

export function CreateWorldPartyChatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyChatRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'text': json['text'],
  };
}

export function CreateWorldPartyChatRequestToJSON(value?: CreateWorldPartyChatRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'text': value.text,
  };
}

