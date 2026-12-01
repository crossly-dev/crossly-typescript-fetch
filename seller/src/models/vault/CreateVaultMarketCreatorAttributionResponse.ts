export interface CreateVaultMarketCreatorAttributionResponse {
	attribution: any | null;
}
export function CreateVaultMarketCreatorAttributionResponseFromJSON(json: any): CreateVaultMarketCreatorAttributionResponse {
	return CreateVaultMarketCreatorAttributionResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketCreatorAttributionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketCreatorAttributionResponse {
	if (json == null) return json;
	return {
		'attribution': json['attribution'],
	};
}
export function CreateVaultMarketCreatorAttributionResponseToJSON(value?: CreateVaultMarketCreatorAttributionResponse | null): any {
	if (value == null) return value;
	return {
		'attribution': value.attribution,
	};
}
