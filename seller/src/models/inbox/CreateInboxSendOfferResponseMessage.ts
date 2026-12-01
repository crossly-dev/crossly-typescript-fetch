import { exists } from '../../runtime.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'videoUrl': json['videoUrl'] ?? undefined,
		'syncedAt': !exists(json, 'syncedAt') ? undefined : (json['syncedAt'] === null ? null : new Date(json['syncedAt'])),
		'offerAmount': json['offerAmount'] ?? undefined,
		'offerStatus': json['offerStatus'] ?? undefined,
		'conversationId': json['conversationId'],
		'platformMessageId': json['platformMessageId'] ?? undefined,
		'sender': json['sender'],
		'body': json['body'] ?? undefined,
		'authorUserId': json['authorUserId'] ?? undefined,
		'attachments': json['attachments'] ?? undefined,
		'sentAt': (new Date(json['sentAt'])),
		'aiIntent': json['aiIntent'] ?? undefined,
		'aiUrgency': json['aiUrgency'] ?? undefined,
		'aiScamScore': json['aiScamScore'] ?? undefined,
		'aiSuggestedReply': json['aiSuggestedReply'] ?? undefined,
		'aiTriagedAt': !exists(json, 'aiTriagedAt') ? undefined : (json['aiTriagedAt'] === null ? null : new Date(json['aiTriagedAt'])),
		'stickerId': json['stickerId'] ?? undefined,
		'gifUrl': json['gifUrl'] ?? undefined,
		'videoThumbUrl': json['videoThumbUrl'] ?? undefined,
		'voiceUrl': json['voiceUrl'] ?? undefined,
		'voiceDurationSeconds': json['voiceDurationSeconds'] ?? undefined,
		'readAt': !exists(json, 'readAt') ? undefined : (json['readAt'] === null ? null : new Date(json['readAt'])),
		'deliveryStatus': json['deliveryStatus'] ?? undefined,
		'deliveryError': json['deliveryError'] ?? undefined,
		'automation': json['automation'] ?? undefined,
		'automationWorkflowId': json['automationWorkflowId'] ?? undefined,
		'automationRunId': json['automationRunId'] ?? undefined,
	};
}
export function CreateInboxSendOfferResponseMessageToJSON(value?: CreateInboxSendOfferResponseMessage | null): any {
	if (value == null) return value;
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
