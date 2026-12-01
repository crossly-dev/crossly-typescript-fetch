export interface GetVaultMarketPredictionMarketHistoryResponseNow {
	volume24hContracts: number;
	probabilityBps?: number | null;
	basis: GetVaultMarketPredictionMarketHistoryResponseNowBasisEnum;
	quality: string;
	yesBidCents?: number | null;
	yesAskCents?: number | null;
	lastYesCents?: number | null;
	volumeContracts: number;
	openInterest: number;
}
export enum GetVaultMarketPredictionMarketHistoryResponseNowBasisEnum {
	None = 'none',
	Mid = 'mid',
	Last = 'last'
}
export function GetVaultMarketPredictionMarketHistoryResponseNowFromJSON(json: any): GetVaultMarketPredictionMarketHistoryResponseNow {
	return GetVaultMarketPredictionMarketHistoryResponseNowFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMarketHistoryResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketHistoryResponseNow {
	if (json == null) return json;
	return {
		'volume24hContracts': json['volume24hContracts'],
		'probabilityBps': json['probabilityBps'] ?? undefined,
		'basis': json['basis'],
		'quality': json['quality'],
		'yesBidCents': json['yesBidCents'] ?? undefined,
		'yesAskCents': json['yesAskCents'] ?? undefined,
		'lastYesCents': json['lastYesCents'] ?? undefined,
		'volumeContracts': json['volumeContracts'],
		'openInterest': json['openInterest'],
	};
}
export function GetVaultMarketPredictionMarketHistoryResponseNowToJSON(value?: GetVaultMarketPredictionMarketHistoryResponseNow | null): any {
	if (value == null) return value;
	return {
		'volume24hContracts': value.volume24hContracts,
		'probabilityBps': value.probabilityBps,
		'basis': value.basis,
		'quality': value.quality,
		'yesBidCents': value.yesBidCents,
		'yesAskCents': value.yesAskCents,
		'lastYesCents': value.lastYesCents,
		'volumeContracts': value.volumeContracts,
		'openInterest': value.openInterest,
	};
}
