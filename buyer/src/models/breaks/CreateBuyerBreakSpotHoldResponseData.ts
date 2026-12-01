export interface CreateBuyerBreakSpotHoldResponseData {
	heldUntil: string;
	slug?: string | null;
}
export function CreateBuyerBreakSpotHoldResponseDataFromJSON(json: any): CreateBuyerBreakSpotHoldResponseData {
	return CreateBuyerBreakSpotHoldResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerBreakSpotHoldResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBreakSpotHoldResponseData {
	if (json == null) return json;
	return {
		'heldUntil': json['heldUntil'],
		'slug': json['slug'] ?? undefined,
	};
}
export function CreateBuyerBreakSpotHoldResponseDataToJSON(value?: CreateBuyerBreakSpotHoldResponseData | null): any {
	if (value == null) return value;
	return {
		'heldUntil': value.heldUntil,
		'slug': value.slug,
	};
}
