export interface GetBuyerOrderPriceProtectionResponseData {
	until: string;
	active: boolean;
	creditedCents: number;
}
export function GetBuyerOrderPriceProtectionResponseDataFromJSON(json: any): GetBuyerOrderPriceProtectionResponseData {
	return GetBuyerOrderPriceProtectionResponseDataFromJSONTyped(json, false);
}
export function GetBuyerOrderPriceProtectionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderPriceProtectionResponseData {
	if (json == null) return json;
	return {
		'until': json['until'],
		'active': json['active'],
		'creditedCents': json['creditedCents'],
	};
}
export function GetBuyerOrderPriceProtectionResponseDataToJSON(value?: GetBuyerOrderPriceProtectionResponseData | null): any {
	if (value == null) return value;
	return {
		'until': value.until,
		'active': value.active,
		'creditedCents': value.creditedCents,
	};
}
