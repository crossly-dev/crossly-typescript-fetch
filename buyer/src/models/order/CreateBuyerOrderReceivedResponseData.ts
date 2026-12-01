export interface CreateBuyerOrderReceivedResponseData {
	ok: boolean;
	/** Feedback can now be left on this order. */
	canReview: boolean;
	alreadyConfirmed?: boolean | null;
	buyerReceivedAt?: string | null;
}
export function CreateBuyerOrderReceivedResponseDataFromJSON(json: any): CreateBuyerOrderReceivedResponseData {
	return CreateBuyerOrderReceivedResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerOrderReceivedResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderReceivedResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'canReview': json['canReview'],
		'alreadyConfirmed': json['alreadyConfirmed'] ?? undefined,
		'buyerReceivedAt': json['buyerReceivedAt'] ?? undefined,
	};
}
export function CreateBuyerOrderReceivedResponseDataToJSON(value?: CreateBuyerOrderReceivedResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'canReview': value.canReview,
		'alreadyConfirmed': value.alreadyConfirmed,
		'buyerReceivedAt': value.buyerReceivedAt,
	};
}
