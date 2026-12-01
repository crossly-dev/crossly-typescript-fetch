import { CreateInboxSendOfferResponseMessage, CreateInboxSendOfferResponseMessageFromJSON, CreateInboxSendOfferResponseMessageToJSON } from './CreateInboxSendOfferResponseMessage.ts';
export interface CreateInboxSendOfferResponse {
	jobId: string;
	messageId: string;
	deliveryStatus?: CreateInboxSendOfferResponseDeliveryStatusEnum;
	message: CreateInboxSendOfferResponseMessage;
}
export enum CreateInboxSendOfferResponseDeliveryStatusEnum {
	Sending = 'sending',
	Sent = 'sent',
	Failed = 'failed'
}
export function CreateInboxSendOfferResponseFromJSON(json: any): CreateInboxSendOfferResponse {
	return CreateInboxSendOfferResponseFromJSONTyped(json, false);
}
export function CreateInboxSendOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxSendOfferResponse {
	if (json == null) return json;
	return {
		'jobId': json['jobId'],
		'messageId': json['messageId'],
		'deliveryStatus': json['deliveryStatus'] ?? undefined,
		'message': CreateInboxSendOfferResponseMessageFromJSON(json['message']),
	};
}
export function CreateInboxSendOfferResponseToJSON(value?: CreateInboxSendOfferResponse | null): any {
	if (value == null) return value;
	return {
		'jobId': value.jobId,
		'messageId': value.messageId,
		'deliveryStatus': value.deliveryStatus,
		'message': CreateInboxSendOfferResponseMessageToJSON(value.message),
	};
}
