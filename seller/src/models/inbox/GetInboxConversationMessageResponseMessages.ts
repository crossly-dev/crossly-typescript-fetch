import { exists, mapValues } from '../../runtime.ts';
export interface GetInboxConversationMessageResponseMessages {
  id: string;
  conversationId: string;
  platformMessageId?: string | null;
  sender: string;
  body?: string | null;
  attachments?: Array<string> | null;
  sentAt: Date;
  syncedAt?: Date | null;
  aiIntent?: string | null;
  aiUrgency?: string | null;
  aiScamScore?: number | null;
  aiSuggestedReply?: string | null;
  aiTriagedAt?: Date | null;
  offerAmount?: string | null;
  offerStatus?: GetInboxConversationMessageResponseMessagesOfferStatusEnum;
}

export enum GetInboxConversationMessageResponseMessagesOfferStatusEnum {
  Expired = 'expired',
  Pending = 'pending',
  Accepted = 'accepted',
  Declined = 'declined',
  Voided = 'voided'
}

export function GetInboxConversationMessageResponseMessagesFromJSON(json: any): GetInboxConversationMessageResponseMessages {
  return GetInboxConversationMessageResponseMessagesFromJSONTyped(json, false);
}

export function GetInboxConversationMessageResponseMessagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxConversationMessageResponseMessages {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'conversationId': json['conversationId'],
    'platformMessageId': !exists(json, 'platformMessageId') ? undefined : json['platformMessageId'],
    'sender': json['sender'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'attachments': !exists(json, 'attachments') ? undefined : json['attachments'],
    'sentAt': (new Date(json['sentAt'])),
    'syncedAt': !exists(json, 'syncedAt') ? undefined : (json['syncedAt'] === null ? null : new Date(json['syncedAt'])),
    'aiIntent': !exists(json, 'aiIntent') ? undefined : json['aiIntent'],
    'aiUrgency': !exists(json, 'aiUrgency') ? undefined : json['aiUrgency'],
    'aiScamScore': !exists(json, 'aiScamScore') ? undefined : json['aiScamScore'],
    'aiSuggestedReply': !exists(json, 'aiSuggestedReply') ? undefined : json['aiSuggestedReply'],
    'aiTriagedAt': !exists(json, 'aiTriagedAt') ? undefined : (json['aiTriagedAt'] === null ? null : new Date(json['aiTriagedAt'])),
    'offerAmount': !exists(json, 'offerAmount') ? undefined : json['offerAmount'],
    'offerStatus': !exists(json, 'offerStatus') ? undefined : json['offerStatus'],
  };
}

export function GetInboxConversationMessageResponseMessagesToJSON(value?: GetInboxConversationMessageResponseMessages | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'conversationId': value.conversationId,
    'platformMessageId': value.platformMessageId,
    'sender': value.sender,
    'body': value.body,
    'attachments': value.attachments,
    'sentAt': (value.sentAt.toISOString()),
    'syncedAt': value.syncedAt === undefined ? undefined : (value.syncedAt === null ? null : value.syncedAt.toISOString()),
    'aiIntent': value.aiIntent,
    'aiUrgency': value.aiUrgency,
    'aiScamScore': value.aiScamScore,
    'aiSuggestedReply': value.aiSuggestedReply,
    'aiTriagedAt': value.aiTriagedAt === undefined ? undefined : (value.aiTriagedAt === null ? null : value.aiTriagedAt.toISOString()),
    'offerAmount': value.offerAmount,
    'offerStatus': value.offerStatus,
  };
}

