export interface CreateBuyerCaseCounterRequest {
	/** The refund you are asking for, in cents. */
	amountCents: number;
	/** Optional note to the seller. */
	note?: string;
}
export function CreateBuyerCaseCounterRequestFromJSON(json: any): CreateBuyerCaseCounterRequest {
	return CreateBuyerCaseCounterRequestFromJSONTyped(json, false);
}
export function CreateBuyerCaseCounterRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCaseCounterRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateBuyerCaseCounterRequestToJSON(value?: CreateBuyerCaseCounterRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'note': value.note,
	};
}
