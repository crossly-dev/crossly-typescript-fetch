export interface CreateCbxRedemptionQuoteRequest {
	serviceKind: string;
	listPriceCents: number;
}
export function CreateCbxRedemptionQuoteRequestFromJSON(json: any): CreateCbxRedemptionQuoteRequest {
	return CreateCbxRedemptionQuoteRequestFromJSONTyped(json, false);
}
export function CreateCbxRedemptionQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRedemptionQuoteRequest {
	if (json == null) return json;
	return {
		'serviceKind': json['serviceKind'],
		'listPriceCents': json['listPriceCents'],
	};
}
export function CreateCbxRedemptionQuoteRequestToJSON(value?: CreateCbxRedemptionQuoteRequest | null): any {
	if (value == null) return value;
	return {
		'serviceKind': value.serviceKind,
		'listPriceCents': value.listPriceCents,
	};
}
