export interface ListBuyerVaultMarketPredictionMarketsItemProbability {
	label: string;
	practice: boolean;
	bps?: number | null;
	basis: ListBuyerVaultMarketPredictionMarketsItemProbabilityBasisEnum;
	quality: string;
}
export enum ListBuyerVaultMarketPredictionMarketsItemProbabilityBasisEnum {
	None = 'none',
	Mid = 'mid',
	Last = 'last'
}
export function ListBuyerVaultMarketPredictionMarketsItemProbabilityFromJSON(json: any): ListBuyerVaultMarketPredictionMarketsItemProbability {
	return ListBuyerVaultMarketPredictionMarketsItemProbabilityFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketPredictionMarketsItemProbabilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionMarketsItemProbability {
	if (json == null) return json;
	return {
		'label': json['label'],
		'practice': json['practice'],
		'bps': json['bps'] ?? undefined,
		'basis': json['basis'],
		'quality': json['quality'],
	};
}
export function ListBuyerVaultMarketPredictionMarketsItemProbabilityToJSON(value?: ListBuyerVaultMarketPredictionMarketsItemProbability | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'practice': value.practice,
		'bps': value.bps,
		'basis': value.basis,
		'quality': value.quality,
	};
}
