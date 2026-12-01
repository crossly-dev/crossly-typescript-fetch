export interface GetBuyerCollectionSetResponseDataLeaderboard {
	rank: number;
	name: string;
	owned: number;
}
export function GetBuyerCollectionSetResponseDataLeaderboardFromJSON(json: any): GetBuyerCollectionSetResponseDataLeaderboard {
	return GetBuyerCollectionSetResponseDataLeaderboardFromJSONTyped(json, false);
}
export function GetBuyerCollectionSetResponseDataLeaderboardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionSetResponseDataLeaderboard {
	if (json == null) return json;
	return {
		'rank': json['rank'],
		'name': json['name'],
		'owned': json['owned'],
	};
}
export function GetBuyerCollectionSetResponseDataLeaderboardToJSON(value?: GetBuyerCollectionSetResponseDataLeaderboard | null): any {
	if (value == null) return value;
	return {
		'rank': value.rank,
		'name': value.name,
		'owned': value.owned,
	};
}
