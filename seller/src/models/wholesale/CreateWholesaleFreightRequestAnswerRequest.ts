export interface CreateWholesaleFreightRequestAnswerRequest {
	quotedCents: number;
	note?: string;
}
export function CreateWholesaleFreightRequestAnswerRequestFromJSON(json: any): CreateWholesaleFreightRequestAnswerRequest {
	return CreateWholesaleFreightRequestAnswerRequestFromJSONTyped(json, false);
}
export function CreateWholesaleFreightRequestAnswerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleFreightRequestAnswerRequest {
	if (json == null) return json;
	return {
		'quotedCents': json['quotedCents'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateWholesaleFreightRequestAnswerRequestToJSON(value?: CreateWholesaleFreightRequestAnswerRequest | null): any {
	if (value == null) return value;
	return {
		'quotedCents': value.quotedCents,
		'note': value.note,
	};
}
