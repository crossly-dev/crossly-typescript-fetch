export interface GetStorefrontMerchResponseDataCategories {
	main: string;
	sub?: string | null;
	count: number;
}
export function GetStorefrontMerchResponseDataCategoriesFromJSON(json: any): GetStorefrontMerchResponseDataCategories {
	return GetStorefrontMerchResponseDataCategoriesFromJSONTyped(json, false);
}
export function GetStorefrontMerchResponseDataCategoriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponseDataCategories {
	if (json == null) return json;
	return {
		'main': json['main'],
		'sub': json['sub'] ?? undefined,
		'count': json['count'],
	};
}
export function GetStorefrontMerchResponseDataCategoriesToJSON(value?: GetStorefrontMerchResponseDataCategories | null): any {
	if (value == null) return value;
	return {
		'main': value.main,
		'sub': value.sub,
		'count': value.count,
	};
}
