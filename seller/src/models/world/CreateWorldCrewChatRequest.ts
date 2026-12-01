import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldCrewChatRequest {
  text: string;
}

export function CreateWorldCrewChatRequestFromJSON(json: any): CreateWorldCrewChatRequest {
  return CreateWorldCrewChatRequestFromJSONTyped(json, false);
}

export function CreateWorldCrewChatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewChatRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'text': json['text'],
  };
}

export function CreateWorldCrewChatRequestToJSON(value?: CreateWorldCrewChatRequest | null): any {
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

