export interface CreateConversationMessageResponse {
	id: string;
	conversationId: string;
	sender: string;
	body: string;
	sentAt: Date;
	deliveryStatus?: CreateConversationMessageResponseDeliveryStatusEnum;
	jobId: string;
}
export enum CreateConversationMessageResponseDeliveryStatusEnum {
	Sending = 'sending',
	Sent = 'sent',
	Failed = 'failed'
}
export function CreateConversationMessageResponseFromJSON(json: any): CreateConversationMessageResponse {
	return CreateConversationMessageResponseFromJSONTyped(json, false);
}
export function CreateConversationMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConversationMessageResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'conversationId': json['conversationId'],
		'sender': json['sender'],
		'body': json['body'],
		'sentAt': (new Date(json['sentAt'])),
		'deliveryStatus': json['deliveryStatus'] ?? undefined,
		'jobId': json['jobId'],
	};
}
export function CreateConversationMessageResponseToJSON(value?: CreateConversationMessageResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'conversationId': value.conversationId,
		'sender': value.sender,
		'body': value.body,
		'sentAt': (value.sentAt.toISOString()),
		'deliveryStatus': value.deliveryStatus,
		'jobId': value.jobId,
	};
}
