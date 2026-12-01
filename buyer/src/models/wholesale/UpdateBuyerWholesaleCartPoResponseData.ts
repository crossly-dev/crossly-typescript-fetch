export interface UpdateBuyerWholesaleCartPoResponseData {
	poReference?: string | null;
}
export function UpdateBuyerWholesaleCartPoResponseDataFromJSON(json: any): UpdateBuyerWholesaleCartPoResponseData {
	return UpdateBuyerWholesaleCartPoResponseDataFromJSONTyped(json, false);
}
export function UpdateBuyerWholesaleCartPoResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWholesaleCartPoResponseData {
	if (json == null) return json;
	return {
		'poReference': json['poReference'] ?? undefined,
	};
}
export function UpdateBuyerWholesaleCartPoResponseDataToJSON(value?: UpdateBuyerWholesaleCartPoResponseData | null): any {
	if (value == null) return value;
	return {
		'poReference': value.poReference,
	};
}
