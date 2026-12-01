export interface GetVaultMarketPaperResponseLeaderboard {
	optIn: boolean;
	displayName?: string | null;
}
export function GetVaultMarketPaperResponseLeaderboardFromJSON(json: any): GetVaultMarketPaperResponseLeaderboard {
	return GetVaultMarketPaperResponseLeaderboardFromJSONTyped(json, false);
}
export function GetVaultMarketPaperResponseLeaderboardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponseLeaderboard {
	if (json == null) return json;
	return {
		'optIn': json['optIn'],
		'displayName': json['displayName'] ?? undefined,
	};
}
export function GetVaultMarketPaperResponseLeaderboardToJSON(value?: GetVaultMarketPaperResponseLeaderboard | null): any {
	if (value == null) return value;
	return {
		'optIn': value.optIn,
		'displayName': value.displayName,
	};
}
