export interface CreateBuyerLayawayPayRequest {
	amountCents?: number;
}
export function CreateBuyerLayawayPayRequestFromJSON(json: any): CreateBuyerLayawayPayRequest {
	return CreateBuyerLayawayPayRequestFromJSONTyped(json, false);
}
export function CreateBuyerLayawayPayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLayawayPayRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'] ?? undefined,
	};
}
export function CreateBuyerLayawayPayRequestToJSON(value?: CreateBuyerLayawayPayRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
	};
}
