import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateInboxConversationResponseConversation,
  UpdateInboxConversationResponseConversationFromJSON,
  UpdateInboxConversationResponseConversationFromJSONTyped,
  UpdateInboxConversationResponseConversationToJSON,
} from './UpdateInboxConversationResponseConversation.ts';

export interface UpdateInboxConversationResponse {
  conversation: UpdateInboxConversationResponseConversation;
}

export function UpdateInboxConversationResponseFromJSON(json: any): UpdateInboxConversationResponse {
  return UpdateInboxConversationResponseFromJSONTyped(json, false);
}

export function UpdateInboxConversationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxConversationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conversation': UpdateInboxConversationResponseConversationFromJSON(json['conversation']),
  };
}

export function UpdateInboxConversationResponseToJSON(value?: UpdateInboxConversationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conversation': UpdateInboxConversationResponseConversationToJSON(value.conversation),
  };
}

