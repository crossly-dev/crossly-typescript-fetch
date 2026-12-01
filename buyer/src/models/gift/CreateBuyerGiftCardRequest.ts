import { exists } from '../../runtime.ts';
export interface CreateBuyerGiftCardRequest {
	amountCents: number;
	recipientEmail: string;
	recipientName?: string;
	message?: string;
	deliverAt?: Date;
}
export function CreateBuyerGiftCardRequestFromJSON(json: any): CreateBuyerGiftCardRequest {
	return CreateBuyerGiftCardRequestFromJSONTyped(json, false);
}
export function CreateBuyerGiftCardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'recipientEmail': json['recipientEmail'],
		'recipientName': json['recipientName'] ?? undefined,
		'message': json['message'] ?? undefined,
		'deliverAt': !exists(json, 'deliverAt') ? undefined : (new Date(json['deliverAt'])),
	};
}
export function CreateBuyerGiftCardRequestToJSON(value?: CreateBuyerGiftCardRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'recipientEmail': value.recipientEmail,
		'recipientName': value.recipientName,
		'message': value.message,
		'deliverAt': value.deliverAt === undefined ? undefined : (value.deliverAt.toISOString()),
	};
}
