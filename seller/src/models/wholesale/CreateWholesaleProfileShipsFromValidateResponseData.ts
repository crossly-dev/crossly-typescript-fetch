export interface CreateWholesaleProfileShipsFromValidateResponseData {
	postalCode: string;
	country: string;
	city?: string | null;
	region?: string | null;
	validatedAt?: string | null;
}
export function CreateWholesaleProfileShipsFromValidateResponseDataFromJSON(json: any): CreateWholesaleProfileShipsFromValidateResponseData {
	return CreateWholesaleProfileShipsFromValidateResponseDataFromJSONTyped(json, false);
}
export function CreateWholesaleProfileShipsFromValidateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleProfileShipsFromValidateResponseData {
	if (json == null) return json;
	return {
		'postalCode': json['postalCode'],
		'country': json['country'],
		'city': json['city'] ?? undefined,
		'region': json['region'] ?? undefined,
		'validatedAt': json['validatedAt'] ?? undefined,
	};
}
export function CreateWholesaleProfileShipsFromValidateResponseDataToJSON(value?: CreateWholesaleProfileShipsFromValidateResponseData | null): any {
	if (value == null) return value;
	return {
		'postalCode': value.postalCode,
		'country': value.country,
		'city': value.city,
		'region': value.region,
		'validatedAt': value.validatedAt,
	};
}
