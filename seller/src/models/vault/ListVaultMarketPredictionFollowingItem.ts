export interface ListVaultMarketPredictionFollowingItem {
	forecasterId: string;
	displayName: string;
	since: string;
}
export function ListVaultMarketPredictionFollowingItemFromJSON(json: any): ListVaultMarketPredictionFollowingItem {
	return ListVaultMarketPredictionFollowingItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionFollowingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionFollowingItem {
	if (json == null) return json;
	return {
		'forecasterId': json['forecasterId'],
		'displayName': json['displayName'],
		'since': json['since'],
	};
}
export function ListVaultMarketPredictionFollowingItemToJSON(value?: ListVaultMarketPredictionFollowingItem | null): any {
	if (value == null) return value;
	return {
		'forecasterId': value.forecasterId,
		'displayName': value.displayName,
		'since': value.since,
	};
}
