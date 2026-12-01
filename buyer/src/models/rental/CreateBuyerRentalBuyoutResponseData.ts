export interface CreateBuyerRentalBuyoutResponseData {
	priceCents: number;
	creditCents: number;
	dueCents: number;
	enabled: boolean;
	clientSecret?: string | null;
}
export function CreateBuyerRentalBuyoutResponseDataFromJSON(json: any): CreateBuyerRentalBuyoutResponseData {
	return CreateBuyerRentalBuyoutResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerRentalBuyoutResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalBuyoutResponseData {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'creditCents': json['creditCents'],
		'dueCents': json['dueCents'],
		'enabled': json['enabled'],
		'clientSecret': json['clientSecret'] ?? undefined,
	};
}
export function CreateBuyerRentalBuyoutResponseDataToJSON(value?: CreateBuyerRentalBuyoutResponseData | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'creditCents': value.creditCents,
		'dueCents': value.dueCents,
		'enabled': value.enabled,
		'clientSecret': value.clientSecret,
	};
}
