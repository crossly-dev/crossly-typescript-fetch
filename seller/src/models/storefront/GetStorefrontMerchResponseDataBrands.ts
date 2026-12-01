export interface GetStorefrontMerchResponseDataBrands {
	brand: string;
	count: number;
}
export function GetStorefrontMerchResponseDataBrandsFromJSON(json: any): GetStorefrontMerchResponseDataBrands {
	return GetStorefrontMerchResponseDataBrandsFromJSONTyped(json, false);
}
export function GetStorefrontMerchResponseDataBrandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponseDataBrands {
	if (json == null) return json;
	return {
		'brand': json['brand'],
		'count': json['count'],
	};
}
export function GetStorefrontMerchResponseDataBrandsToJSON(value?: GetStorefrontMerchResponseDataBrands | null): any {
	if (value == null) return value;
	return {
		'brand': value.brand,
		'count': value.count,
	};
}
