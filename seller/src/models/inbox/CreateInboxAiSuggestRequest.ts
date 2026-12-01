import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxAiSuggestRequest {
  conversationId: string;
}

export function CreateInboxAiSuggestRequestFromJSON(json: any): CreateInboxAiSuggestRequest {
  return CreateInboxAiSuggestRequestFromJSONTyped(json, false);
}

export function CreateInboxAiSuggestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxAiSuggestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conversationId': json['conversationId'],
  };
}

export function CreateInboxAiSuggestRequestToJSON(value?: CreateInboxAiSuggestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conversationId': value.conversationId,
  };
}

