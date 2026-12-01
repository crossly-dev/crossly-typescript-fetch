export interface GetVaultMarketPredictionLeaderboardResponseRows {
	rank: number;
	forecasterId: string;
	displayName: string;
	pnlCents: number;
	settled: number;
	accuracyBps?: number | null;
	forecasts: number;
	brier?: number | null;
}
export function GetVaultMarketPredictionLeaderboardResponseRowsFromJSON(json: any): GetVaultMarketPredictionLeaderboardResponseRows {
	return GetVaultMarketPredictionLeaderboardResponseRowsFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionLeaderboardResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLeaderboardResponseRows {
	if (json == null) return json;
	return {
		'rank': json['rank'],
		'forecasterId': json['forecasterId'],
		'displayName': json['displayName'],
		'pnlCents': json['pnlCents'],
		'settled': json['settled'],
		'accuracyBps': json['accuracyBps'] ?? undefined,
		'forecasts': json['forecasts'],
		'brier': json['brier'] ?? undefined,
	};
}
export function GetVaultMarketPredictionLeaderboardResponseRowsToJSON(value?: GetVaultMarketPredictionLeaderboardResponseRows | null): any {
	if (value == null) return value;
	return {
		'rank': value.rank,
		'forecasterId': value.forecasterId,
		'displayName': value.displayName,
		'pnlCents': value.pnlCents,
		'settled': value.settled,
		'accuracyBps': value.accuracyBps,
		'forecasts': value.forecasts,
		'brier': value.brier,
	};
}
