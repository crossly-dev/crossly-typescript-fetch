import { NameSlug, NameSlugFromJSON, NameSlugToJSON } from '../common/NameSlug.ts';
export interface GetVaultMarketOptionRiskResponseBetaWeighted {
	index: NameSlug;
	indexCents?: number | null;
	deltaIndexUnits?: number | null;
	note: string;
}
export function GetVaultMarketOptionRiskResponseBetaWeightedFromJSON(json: any): GetVaultMarketOptionRiskResponseBetaWeighted {
	return GetVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped(json, false);
}
export function GetVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionRiskResponseBetaWeighted {
	if (json == null) return json;
	return {
		'index': NameSlugFromJSON(json['index']),
		'indexCents': json['indexCents'] ?? undefined,
		'deltaIndexUnits': json['deltaIndexUnits'] ?? undefined,
		'note': json['note'],
	};
}
export function GetVaultMarketOptionRiskResponseBetaWeightedToJSON(value?: GetVaultMarketOptionRiskResponseBetaWeighted | null): any {
	if (value == null) return value;
	return {
		'index': NameSlugToJSON(value.index),
		'indexCents': value.indexCents,
		'deltaIndexUnits': value.deltaIndexUnits,
		'note': value.note,
	};
}
