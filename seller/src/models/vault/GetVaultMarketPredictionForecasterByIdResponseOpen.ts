export interface GetVaultMarketPredictionForecasterByIdResponseOpen {
	marketId: string;
	title: string;
	side: string;
	expiryDay: string;
}
export function GetVaultMarketPredictionForecasterByIdResponseOpenFromJSON(json: any): GetVaultMarketPredictionForecasterByIdResponseOpen {
	return GetVaultMarketPredictionForecasterByIdResponseOpenFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionForecasterByIdResponseOpenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionForecasterByIdResponseOpen {
	if (json == null) return json;
	return {
		'marketId': json['marketId'],
		'title': json['title'],
		'side': json['side'],
		'expiryDay': json['expiryDay'],
	};
}
export function GetVaultMarketPredictionForecasterByIdResponseOpenToJSON(value?: GetVaultMarketPredictionForecasterByIdResponseOpen | null): any {
	if (value == null) return value;
	return {
		'marketId': value.marketId,
		'title': value.title,
		'side': value.side,
		'expiryDay': value.expiryDay,
	};
}
