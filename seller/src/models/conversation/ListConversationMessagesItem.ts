import { exists, mapValues } from '../../runtime.ts';
export interface ListConversationMessagesItem {
  id: string;
  conversationId: string;
  platformMessageId?: string | null;
  sender: string;
  body?: string | null;
  attachments?: Array<string> | null;
  sentAt: Date;
  readAt?: Date | null;
  deliveryStatus?: ListConversationMessagesItemDeliveryStatusEnum;
}

export enum ListConversationMessagesItemDeliveryStatusEnum {
  Sending = 'sending',
  Sent = 'sent',
  Failed = 'failed'
}

export function ListConversationMessagesItemFromJSON(json: any): ListConversationMessagesItem {
  return ListConversationMessagesItemFromJSONTyped(json, false);
}

export function ListConversationMessagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConversationMessagesItem {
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
    'readAt': !exists(json, 'readAt') ? undefined : (json['readAt'] === null ? null : new Date(json['readAt'])),
    'deliveryStatus': !exists(json, 'deliveryStatus') ? undefined : json['deliveryStatus'],
  };
}

export function ListConversationMessagesItemToJSON(value?: ListConversationMessagesItem | null): any {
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
    'readAt': value.readAt === undefined ? undefined : (value.readAt === null ? null : value.readAt.toISOString()),
    'deliveryStatus': value.deliveryStatus,
  };
}

