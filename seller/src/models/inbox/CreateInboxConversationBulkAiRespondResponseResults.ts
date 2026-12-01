import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxConversationBulkAiRespondResponseResults {
  conversationId: string;
  ok: boolean;
  suggestion?: string | null;
  error?: string | null;
}

export function CreateInboxConversationBulkAiRespondResponseResultsFromJSON(json: any): CreateInboxConversationBulkAiRespondResponseResults {
  return CreateInboxConversationBulkAiRespondResponseResultsFromJSONTyped(json, false);
}

export function CreateInboxConversationBulkAiRespondResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkAiRespondResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conversationId': json['conversationId'],
    'ok': json['ok'],
    'suggestion': !exists(json, 'suggestion') ? undefined : json['suggestion'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateInboxConversationBulkAiRespondResponseResultsToJSON(value?: CreateInboxConversationBulkAiRespondResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conversationId': value.conversationId,
    'ok': value.ok,
    'suggestion': value.suggestion,
    'error': value.error,
  };
}

