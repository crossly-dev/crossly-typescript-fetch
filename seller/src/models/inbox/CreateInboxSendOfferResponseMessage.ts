import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxSendOfferResponseMessage {
  id: string;
  videoUrl?: string | null;
  syncedAt?: Date | null;
  offerAmount?: string | null;
  offerStatus?: CreateInboxSendOfferResponseMessageOfferStatusEnum;
  conversationId: string;
  platformMessageId?: string | null;
  sender: string;
  body?: string | null;
  authorUserId?: string | null;
  attachments?: Array<string> | null;
  sentAt: Date;
  aiIntent?: string | null;
  aiUrgency?: string | null;
  aiScamScore?: number | null;
  aiSuggestedReply?: string | null;
  aiTriagedAt?: Date | null;
  stickerId?: string | null;
  gifUrl?: string | null;
  videoThumbUrl?: string | null;
  voiceUrl?: string | null;
  voiceDurationSeconds?: number | null;
  readAt?: Date | null;
  deliveryStatus?: CreateInboxSendOfferResponseMessageDeliveryStatusEnum;
  deliveryError?: string | null;
  automation?: CreateInboxSendOfferResponseMessageAutomationEnum;
  automationWorkflowId?: string | null;
  automationRunId?: string | null;
}

export enum CreateInboxSendOfferResponseMessageOfferStatusEnum {
  Expired = 'expired',
  Pending = 'pending',
  Accepted = 'accepted',
  Declined = 'declined',
  Voided = 'voided'
}/**
*/
export enum CreateInboxSendOfferResponseMessageDeliveryStatusEnum {
  Sending = 'sending',
  Sent = 'sent',
  Failed = 'failed'
}/**
*/
export enum CreateInboxSendOfferResponseMessageAutomationEnum {
  HashHarvest = 'hash_harvest'
}

export function CreateInboxSendOfferResponseMessageFromJSON(json: any): CreateInboxSendOfferResponseMessage {
  return CreateInboxSendOfferResponseMessageFromJSONTyped(json, false);
}

export function CreateInboxSendOfferResponseMessageFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxSendOfferResponseMessage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'syncedAt': !exists(json, 'syncedAt') ? undefined : (json['syncedAt'] === null ? null : new Date(json['syncedAt'])),
    'offerAmount': !exists(json, 'offerAmount') ? undefined : json['offerAmount'],
    'offerStatus': !exists(json, 'offerStatus') ? undefined : json['offerStatus'],
    'conversationId': json['conversationId'],
    'platformMessageId': !exists(json, 'platformMessageId') ? undefined : json['platformMessageId'],
    'sender': json['sender'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'authorUserId': !exists(json, 'authorUserId') ? undefined : json['authorUserId'],
    'attachments': !exists(json, 'attachments') ? undefined : json['attachments'],
    'sentAt': (new Date(json['sentAt'])),
    'aiIntent': !exists(json, 'aiIntent') ? undefined : json['aiIntent'],
    'aiUrgency': !exists(json, 'aiUrgency') ? undefined : json['aiUrgency'],
    'aiScamScore': !exists(json, 'aiScamScore') ? undefined : json['aiScamScore'],
    'aiSuggestedReply': !exists(json, 'aiSuggestedReply') ? undefined : json['aiSuggestedReply'],
    'aiTriagedAt': !exists(json, 'aiTriagedAt') ? undefined : (json['aiTriagedAt'] === null ? null : new Date(json['aiTriagedAt'])),
    'stickerId': !exists(json, 'stickerId') ? undefined : json['stickerId'],
    'gifUrl': !exists(json, 'gifUrl') ? undefined : json['gifUrl'],
    'videoThumbUrl': !exists(json, 'videoThumbUrl') ? undefined : json['videoThumbUrl'],
    'voiceUrl': !exists(json, 'voiceUrl') ? undefined : json['voiceUrl'],
    'voiceDurationSeconds': !exists(json, 'voiceDurationSeconds') ? undefined : json['voiceDurationSeconds'],
    'readAt': !exists(json, 'readAt') ? undefined : (json['readAt'] === null ? null : new Date(json['readAt'])),
    'deliveryStatus': !exists(json, 'deliveryStatus') ? undefined : json['deliveryStatus'],
    'deliveryError': !exists(json, 'deliveryError') ? undefined : json['deliveryError'],
    'automation': !exists(json, 'automation') ? undefined : json['automation'],
    'automationWorkflowId': !exists(json, 'automationWorkflowId') ? undefined : json['automationWorkflowId'],
    'automationRunId': !exists(json, 'automationRunId') ? undefined : json['automationRunId'],
  };
}

export function CreateInboxSendOfferResponseMessageToJSON(value?: CreateInboxSendOfferResponseMessage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'videoUrl': value.videoUrl,
    'syncedAt': value.syncedAt === undefined ? undefined : (value.syncedAt === null ? null : value.syncedAt.toISOString()),
    'offerAmount': value.offerAmount,
    'offerStatus': value.offerStatus,
    'conversationId': value.conversationId,
    'platformMessageId': value.platformMessageId,
    'sender': value.sender,
    'body': value.body,
    'authorUserId': value.authorUserId,
    'attachments': value.attachments,
    'sentAt': (value.sentAt.toISOString()),
    'aiIntent': value.aiIntent,
    'aiUrgency': value.aiUrgency,
    'aiScamScore': value.aiScamScore,
    'aiSuggestedReply': value.aiSuggestedReply,
    'aiTriagedAt': value.aiTriagedAt === undefined ? undefined : (value.aiTriagedAt === null ? null : value.aiTriagedAt.toISOString()),
    'stickerId': value.stickerId,
    'gifUrl': value.gifUrl,
    'videoThumbUrl': value.videoThumbUrl,
    'voiceUrl': value.voiceUrl,
    'voiceDurationSeconds': value.voiceDurationSeconds,
    'readAt': value.readAt === undefined ? undefined : (value.readAt === null ? null : value.readAt.toISOString()),
    'deliveryStatus': value.deliveryStatus,
    'deliveryError': value.deliveryError,
    'automation': value.automation,
    'automationWorkflowId': value.automationWorkflowId,
    'automationRunId': value.automationRunId,
  };
}

