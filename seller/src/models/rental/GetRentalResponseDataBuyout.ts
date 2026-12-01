export interface GetRentalResponseDataBuyout {
	priceCents: number;
	creditCents: number;
	dueCents: number;
	enabled: boolean;
}
export function GetRentalResponseDataBuyoutFromJSON(json: any): GetRentalResponseDataBuyout {
	return GetRentalResponseDataBuyoutFromJSONTyped(json, false);
}
export function GetRentalResponseDataBuyoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseDataBuyout {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'creditCents': json['creditCents'],
		'dueCents': json['dueCents'],
		'enabled': json['enabled'],
	};
}
export function GetRentalResponseDataBuyoutToJSON(value?: GetRentalResponseDataBuyout | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'creditCents': value.creditCents,
		'dueCents': value.dueCents,
		'enabled': value.enabled,
	};
}
