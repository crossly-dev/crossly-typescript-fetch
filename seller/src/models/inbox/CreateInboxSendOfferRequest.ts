export interface CreateInboxSendOfferRequest {
	amount: number;
	/** Optional text sent with the offer; the marketplace shows it as a message of its own. */
	note?: string;
}
export function CreateInboxSendOfferRequestFromJSON(json: any): CreateInboxSendOfferRequest {
	return CreateInboxSendOfferRequestFromJSONTyped(json, false);
}
export function CreateInboxSendOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxSendOfferRequest {
	if (json == null) return json;
	return {
		'amount': json['amount'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateInboxSendOfferRequestToJSON(value?: CreateInboxSendOfferRequest | null): any {
	if (value == null) return value;
	return {
		'amount': value.amount,
		'note': value.note,
	};
}
