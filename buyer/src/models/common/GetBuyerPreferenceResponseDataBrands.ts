export interface GetBuyerPreferenceResponseDataBrands {
	brand: string;
	looks: number;
}
export function GetBuyerPreferenceResponseDataBrandsFromJSON(json: any): GetBuyerPreferenceResponseDataBrands {
	return GetBuyerPreferenceResponseDataBrandsFromJSONTyped(json, false);
}
export function GetBuyerPreferenceResponseDataBrandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponseDataBrands {
	if (json == null) return json;
	return {
		'brand': json['brand'],
		'looks': json['looks'],
	};
}
export function GetBuyerPreferenceResponseDataBrandsToJSON(value?: GetBuyerPreferenceResponseDataBrands | null): any {
	if (value == null) return value;
	return {
		'brand': value.brand,
		'looks': value.looks,
	};
}
