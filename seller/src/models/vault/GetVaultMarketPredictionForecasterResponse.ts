export interface GetVaultMarketPredictionForecasterResponse {
	displayName?: string | null;
	_public: boolean;
	publicSince?: string | null;
	followers: number;
}
export function GetVaultMarketPredictionForecasterResponseFromJSON(json: any): GetVaultMarketPredictionForecasterResponse {
	return GetVaultMarketPredictionForecasterResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionForecasterResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionForecasterResponse {
	if (json == null) return json;
	return {
		'displayName': json['displayName'] ?? undefined,
		'_public': json['public'],
		'publicSince': json['publicSince'] ?? undefined,
		'followers': json['followers'],
	};
}
export function GetVaultMarketPredictionForecasterResponseToJSON(value?: GetVaultMarketPredictionForecasterResponse | null): any {
	if (value == null) return value;
	return {
		'displayName': value.displayName,
		'public': value._public,
		'publicSince': value.publicSince,
		'followers': value.followers,
	};
}
