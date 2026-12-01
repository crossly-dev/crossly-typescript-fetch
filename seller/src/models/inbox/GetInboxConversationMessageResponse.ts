import { exists, mapValues } from '../../runtime.ts';
import {
  GetInboxConversationMessageResponseMessages,
  GetInboxConversationMessageResponseMessagesFromJSON,
  GetInboxConversationMessageResponseMessagesFromJSONTyped,
  GetInboxConversationMessageResponseMessagesToJSON,
} from './GetInboxConversationMessageResponseMessages.ts';

export interface GetInboxConversationMessageResponse {
  messages: Array<GetInboxConversationMessageResponseMessages>;
}

export function GetInboxConversationMessageResponseFromJSON(json: any): GetInboxConversationMessageResponse {
  return GetInboxConversationMessageResponseFromJSONTyped(json, false);
}

export function GetInboxConversationMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxConversationMessageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'messages': ((json['messages'] as Array<any>).map(GetInboxConversationMessageResponseMessagesFromJSON)),
  };
}

export function GetInboxConversationMessageResponseToJSON(value?: GetInboxConversationMessageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'messages': ((value.messages as Array<any>).map(GetInboxConversationMessageResponseMessagesToJSON)),
  };
}

