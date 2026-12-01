import { exists } from '../../runtime.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'conversationId': json['conversationId'],
		'platformMessageId': json['platformMessageId'] ?? undefined,
		'sender': json['sender'],
		'body': json['body'] ?? undefined,
		'attachments': json['attachments'] ?? undefined,
		'sentAt': (new Date(json['sentAt'])),
		'syncedAt': !exists(json, 'syncedAt') ? undefined : (json['syncedAt'] === null ? null : new Date(json['syncedAt'])),
		'aiIntent': json['aiIntent'] ?? undefined,
		'aiUrgency': json['aiUrgency'] ?? undefined,
		'aiScamScore': json['aiScamScore'] ?? undefined,
		'aiSuggestedReply': json['aiSuggestedReply'] ?? undefined,
		'aiTriagedAt': !exists(json, 'aiTriagedAt') ? undefined : (json['aiTriagedAt'] === null ? null : new Date(json['aiTriagedAt'])),
		'offerAmount': json['offerAmount'] ?? undefined,
		'offerStatus': json['offerStatus'] ?? undefined,
	};
}
export function GetInboxConversationMessageResponseMessagesToJSON(value?: GetInboxConversationMessageResponseMessages | null): any {
	if (value == null) return value;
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
