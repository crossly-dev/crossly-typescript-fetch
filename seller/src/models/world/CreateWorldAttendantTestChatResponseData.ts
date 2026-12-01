import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldAttendantTestChatResponseDataReply,
  CreateWorldAttendantTestChatResponseDataReplyFromJSON,
  CreateWorldAttendantTestChatResponseDataReplyFromJSONTyped,
  CreateWorldAttendantTestChatResponseDataReplyToJSON,
} from './CreateWorldAttendantTestChatResponseDataReply.ts';
import {
  CreateWorldAttendantTestChatResponseDataTokens,
  CreateWorldAttendantTestChatResponseDataTokensFromJSON,
  CreateWorldAttendantTestChatResponseDataTokensFromJSONTyped,
  CreateWorldAttendantTestChatResponseDataTokensToJSON,
} from './CreateWorldAttendantTestChatResponseDataTokens.ts';

export interface CreateWorldAttendantTestChatResponseData {
  reply?: CreateWorldAttendantTestChatResponseDataReply | null;
  tokens: CreateWorldAttendantTestChatResponseDataTokens;
  provider: string;
  model: string;
}

export function CreateWorldAttendantTestChatResponseDataFromJSON(json: any): CreateWorldAttendantTestChatResponseData {
  return CreateWorldAttendantTestChatResponseDataFromJSONTyped(json, false);
}

export function CreateWorldAttendantTestChatResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reply': !exists(json, 'reply') ? undefined : CreateWorldAttendantTestChatResponseDataReplyFromJSON(json['reply']),
    'tokens': CreateWorldAttendantTestChatResponseDataTokensFromJSON(json['tokens']),
    'provider': json['provider'],
    'model': json['model'],
  };
}

export function CreateWorldAttendantTestChatResponseDataToJSON(value?: CreateWorldAttendantTestChatResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reply': CreateWorldAttendantTestChatResponseDataReplyToJSON(value.reply),
    'tokens': CreateWorldAttendantTestChatResponseDataTokensToJSON(value.tokens),
    'provider': value.provider,
    'model': value.model,
  };
}

