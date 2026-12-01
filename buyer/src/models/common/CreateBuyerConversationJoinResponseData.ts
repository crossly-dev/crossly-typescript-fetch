import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerConversationJoinResponseData {
  conversationId: string;
}

export function CreateBuyerConversationJoinResponseDataFromJSON(json: any): CreateBuyerConversationJoinResponseData {
  return CreateBuyerConversationJoinResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerConversationJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerConversationJoinResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conversationId': json['conversationId'],
  };
}

export function CreateBuyerConversationJoinResponseDataToJSON(value?: CreateBuyerConversationJoinResponseData | null): any {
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

