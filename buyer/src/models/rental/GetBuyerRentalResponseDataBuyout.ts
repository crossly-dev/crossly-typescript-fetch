export interface GetBuyerRentalResponseDataBuyout {
	priceCents: number;
	creditCents: number;
	dueCents: number;
	enabled: boolean;
}
export function GetBuyerRentalResponseDataBuyoutFromJSON(json: any): GetBuyerRentalResponseDataBuyout {
	return GetBuyerRentalResponseDataBuyoutFromJSONTyped(json, false);
}
export function GetBuyerRentalResponseDataBuyoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponseDataBuyout {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'creditCents': json['creditCents'],
		'dueCents': json['dueCents'],
		'enabled': json['enabled'],
	};
}
export function GetBuyerRentalResponseDataBuyoutToJSON(value?: GetBuyerRentalResponseDataBuyout | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'creditCents': value.creditCents,
		'dueCents': value.dueCents,
		'enabled': value.enabled,
	};
}
