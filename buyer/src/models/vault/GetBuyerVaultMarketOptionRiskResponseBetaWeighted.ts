import { GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex, GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexFromJSON, GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexToJSON } from './GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex.ts';
export interface GetBuyerVaultMarketOptionRiskResponseBetaWeighted {
	index: GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex;
	indexCents?: number | null;
	deltaIndexUnits?: number | null;
	note: string;
}
export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSON(json: any): GetBuyerVaultMarketOptionRiskResponseBetaWeighted {
	return GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionRiskResponseBetaWeighted {
	if (json == null) return json;
	return {
		'index': GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexFromJSON(json['index']),
		'indexCents': json['indexCents'] ?? undefined,
		'deltaIndexUnits': json['deltaIndexUnits'] ?? undefined,
		'note': json['note'],
	};
}
export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedToJSON(value?: GetBuyerVaultMarketOptionRiskResponseBetaWeighted | null): any {
	if (value == null) return value;
	return {
		'index': GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexToJSON(value.index),
		'indexCents': value.indexCents,
		'deltaIndexUnits': value.deltaIndexUnits,
		'note': value.note,
	};
}
