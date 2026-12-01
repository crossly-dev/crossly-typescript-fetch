export interface CreateVaultMarketPredictionForecastResponse {
	marketId: string;
	probabilityBps: number;
	note?: string | null;
}
export function CreateVaultMarketPredictionForecastResponseFromJSON(json: any): CreateVaultMarketPredictionForecastResponse {
	return CreateVaultMarketPredictionForecastResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionForecastResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionForecastResponse {
	if (json == null) return json;
	return {
		'marketId': json['marketId'],
		'probabilityBps': json['probabilityBps'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateVaultMarketPredictionForecastResponseToJSON(value?: CreateVaultMarketPredictionForecastResponse | null): any {
	if (value == null) return value;
	return {
		'marketId': value.marketId,
		'probabilityBps': value.probabilityBps,
		'note': value.note,
	};
}
