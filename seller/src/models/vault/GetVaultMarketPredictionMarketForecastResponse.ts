export interface GetVaultMarketPredictionMarketForecastResponse {
	count: number;
	medianBps?: number | null;
	note: string;
}
export function GetVaultMarketPredictionMarketForecastResponseFromJSON(json: any): GetVaultMarketPredictionMarketForecastResponse {
	return GetVaultMarketPredictionMarketForecastResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMarketForecastResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketForecastResponse {
	if (json == null) return json;
	return {
		'count': json['count'],
		'medianBps': json['medianBps'] ?? undefined,
		'note': json['note'],
	};
}
export function GetVaultMarketPredictionMarketForecastResponseToJSON(value?: GetVaultMarketPredictionMarketForecastResponse | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'medianBps': value.medianBps,
		'note': value.note,
	};
}
