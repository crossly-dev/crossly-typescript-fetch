export interface GetBuyerVaultMarketPredictionMarketHistoryResponsePoints {
	t: string;
	probabilityBps?: number | null;
	yesBidCents?: number | null;
	yesAskCents?: number | null;
	volumeContracts: number;
	openInterest: number;
}
export function GetBuyerVaultMarketPredictionMarketHistoryResponsePointsFromJSON(json: any): GetBuyerVaultMarketPredictionMarketHistoryResponsePoints {
	return GetBuyerVaultMarketPredictionMarketHistoryResponsePointsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketPredictionMarketHistoryResponsePointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketHistoryResponsePoints {
	if (json == null) return json;
	return {
		't': json['t'],
		'probabilityBps': json['probabilityBps'] ?? undefined,
		'yesBidCents': json['yesBidCents'] ?? undefined,
		'yesAskCents': json['yesAskCents'] ?? undefined,
		'volumeContracts': json['volumeContracts'],
		'openInterest': json['openInterest'],
	};
}
export function GetBuyerVaultMarketPredictionMarketHistoryResponsePointsToJSON(value?: GetBuyerVaultMarketPredictionMarketHistoryResponsePoints | null): any {
	if (value == null) return value;
	return {
		't': value.t,
		'probabilityBps': value.probabilityBps,
		'yesBidCents': value.yesBidCents,
		'yesAskCents': value.yesAskCents,
		'volumeContracts': value.volumeContracts,
		'openInterest': value.openInterest,
	};
}
