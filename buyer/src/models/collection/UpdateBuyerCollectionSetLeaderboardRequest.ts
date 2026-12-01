export interface UpdateBuyerCollectionSetLeaderboardRequest {
	optIn: boolean;
}
export function UpdateBuyerCollectionSetLeaderboardRequestFromJSON(json: any): UpdateBuyerCollectionSetLeaderboardRequest {
	return UpdateBuyerCollectionSetLeaderboardRequestFromJSONTyped(json, false);
}
export function UpdateBuyerCollectionSetLeaderboardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCollectionSetLeaderboardRequest {
	if (json == null) return json;
	return {
		'optIn': json['optIn'],
	};
}
export function UpdateBuyerCollectionSetLeaderboardRequestToJSON(value?: UpdateBuyerCollectionSetLeaderboardRequest | null): any {
	if (value == null) return value;
	return {
		'optIn': value.optIn,
	};
}
