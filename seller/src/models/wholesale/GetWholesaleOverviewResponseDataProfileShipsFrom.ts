export interface GetWholesaleOverviewResponseDataProfileShipsFrom {
	postalCode: string;
	country: string;
	city?: string | null;
	region?: string | null;
	validatedAt?: string | null;
}
export function GetWholesaleOverviewResponseDataProfileShipsFromFromJSON(json: any): GetWholesaleOverviewResponseDataProfileShipsFrom {
	return GetWholesaleOverviewResponseDataProfileShipsFromFromJSONTyped(json, false);
}
export function GetWholesaleOverviewResponseDataProfileShipsFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseDataProfileShipsFrom {
	if (json == null) return json;
	return {
		'postalCode': json['postalCode'],
		'country': json['country'],
		'city': json['city'] ?? undefined,
		'region': json['region'] ?? undefined,
		'validatedAt': json['validatedAt'] ?? undefined,
	};
}
export function GetWholesaleOverviewResponseDataProfileShipsFromToJSON(value?: GetWholesaleOverviewResponseDataProfileShipsFrom | null): any {
	if (value == null) return value;
	return {
		'postalCode': value.postalCode,
		'country': value.country,
		'city': value.city,
		'region': value.region,
		'validatedAt': value.validatedAt,
	};
}
