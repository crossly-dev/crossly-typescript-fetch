export interface CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom {
	city?: string | null;
	region?: string | null;
	country: string;
	postalCode: string;
}
export function CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSON(json: any): CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom {
	return CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSONTyped(json, false);
}
export function CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom {
	if (json == null) return json;
	return {
		'city': json['city'] ?? undefined,
		'region': json['region'] ?? undefined,
		'country': json['country'],
		'postalCode': json['postalCode'],
	};
}
export function CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromToJSON(value?: CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom | null): any {
	if (value == null) return value;
	return {
		'city': value.city,
		'region': value.region,
		'country': value.country,
		'postalCode': value.postalCode,
	};
}
