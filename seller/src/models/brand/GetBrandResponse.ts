export interface GetBrandResponse {
	brands: Array<string>;
}
export function GetBrandResponseFromJSON(json: any): GetBrandResponse {
	return GetBrandResponseFromJSONTyped(json, false);
}
export function GetBrandResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandResponse {
	if (json == null) return json;
	return {
		'brands': json['brands'],
	};
}
export function GetBrandResponseToJSON(value?: GetBrandResponse | null): any {
	if (value == null) return value;
	return {
		'brands': value.brands,
	};
}
