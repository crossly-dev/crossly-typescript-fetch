import { exists, mapValues } from '../../runtime.ts';
export interface CreateConversationMessageRequest {
  body: string;
}

export function CreateConversationMessageRequestFromJSON(json: any): CreateConversationMessageRequest {
  return CreateConversationMessageRequestFromJSONTyped(json, false);
}

export function CreateConversationMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConversationMessageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
  };
}

export function CreateConversationMessageRequestToJSON(value?: CreateConversationMessageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
  };
}

