export interface CreateWholesaleProfileShipsFromValidateRequest {
	postalCode: string;
	country: string;
	city?: string | null;
	region?: string | null;
}
export function CreateWholesaleProfileShipsFromValidateRequestFromJSON(json: any): CreateWholesaleProfileShipsFromValidateRequest {
	return CreateWholesaleProfileShipsFromValidateRequestFromJSONTyped(json, false);
}
export function CreateWholesaleProfileShipsFromValidateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleProfileShipsFromValidateRequest {
	if (json == null) return json;
	return {
		'postalCode': json['postalCode'],
		'country': json['country'],
		'city': json['city'] ?? undefined,
		'region': json['region'] ?? undefined,
	};
}
export function CreateWholesaleProfileShipsFromValidateRequestToJSON(value?: CreateWholesaleProfileShipsFromValidateRequest | null): any {
	if (value == null) return value;
	return {
		'postalCode': value.postalCode,
		'country': value.country,
		'city': value.city,
		'region': value.region,
	};
}
