export interface GetVaultMarketPredictionForecasterByIdResponseAllTime {
	pnlCents: number;
	settled: number;
	accuracyBps?: number | null;
	forecasts: number;
	brier?: number | null;
}
export function GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSON(json: any): GetVaultMarketPredictionForecasterByIdResponseAllTime {
	return GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionForecasterByIdResponseAllTime {
	if (json == null) return json;
	return {
		'pnlCents': json['pnlCents'],
		'settled': json['settled'],
		'accuracyBps': json['accuracyBps'] ?? undefined,
		'forecasts': json['forecasts'],
		'brier': json['brier'] ?? undefined,
	};
}
export function GetVaultMarketPredictionForecasterByIdResponseAllTimeToJSON(value?: GetVaultMarketPredictionForecasterByIdResponseAllTime | null): any {
	if (value == null) return value;
	return {
		'pnlCents': value.pnlCents,
		'settled': value.settled,
		'accuracyBps': value.accuracyBps,
		'forecasts': value.forecasts,
		'brier': value.brier,
	};
}
