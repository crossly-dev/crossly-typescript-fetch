export interface GetVaultMarketCreatorAttributionResponse {
	attribution: any | null;
}
export function GetVaultMarketCreatorAttributionResponseFromJSON(json: any): GetVaultMarketCreatorAttributionResponse {
	return GetVaultMarketCreatorAttributionResponseFromJSONTyped(json, false);
}
export function GetVaultMarketCreatorAttributionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorAttributionResponse {
	if (json == null) return json;
	return {
		'attribution': json['attribution'],
	};
}
export function GetVaultMarketCreatorAttributionResponseToJSON(value?: GetVaultMarketCreatorAttributionResponse | null): any {
	if (value == null) return value;
	return {
		'attribution': value.attribution,
	};
}
