export interface GetVaultMarketPredictionRulebookResponse {
	current: any | null;
	versions: any | null;
	chainOk: boolean;
}
export function GetVaultMarketPredictionRulebookResponseFromJSON(json: any): GetVaultMarketPredictionRulebookResponse {
	return GetVaultMarketPredictionRulebookResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionRulebookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionRulebookResponse {
	if (json == null) return json;
	return {
		'current': json['current'],
		'versions': json['versions'],
		'chainOk': json['chainOk'],
	};
}
export function GetVaultMarketPredictionRulebookResponseToJSON(value?: GetVaultMarketPredictionRulebookResponse | null): any {
	if (value == null) return value;
	return {
		'current': value.current,
		'versions': value.versions,
		'chainOk': value.chainOk,
	};
}
