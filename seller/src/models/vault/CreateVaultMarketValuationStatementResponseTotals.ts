import { CreateVaultMarketValuationStatementResponseTotalsByQuality, CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSON, CreateVaultMarketValuationStatementResponseTotalsByQualityToJSON } from './CreateVaultMarketValuationStatementResponseTotalsByQuality.ts';
export interface CreateVaultMarketValuationStatementResponseTotals {
	units: number;
	markedUnits: number;
	unmarkedUnits: number;
	pledgedUnits: number;
	totalCents: number;
	byQuality: CreateVaultMarketValuationStatementResponseTotalsByQuality;
}
export function CreateVaultMarketValuationStatementResponseTotalsFromJSON(json: any): CreateVaultMarketValuationStatementResponseTotals {
	return CreateVaultMarketValuationStatementResponseTotalsFromJSONTyped(json, false);
}
export function CreateVaultMarketValuationStatementResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseTotals {
	if (json == null) return json;
	return {
		'units': json['units'],
		'markedUnits': json['markedUnits'],
		'unmarkedUnits': json['unmarkedUnits'],
		'pledgedUnits': json['pledgedUnits'],
		'totalCents': json['totalCents'],
		'byQuality': CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSON(json['byQuality']),
	};
}
export function CreateVaultMarketValuationStatementResponseTotalsToJSON(value?: CreateVaultMarketValuationStatementResponseTotals | null): any {
	if (value == null) return value;
	return {
		'units': value.units,
		'markedUnits': value.markedUnits,
		'unmarkedUnits': value.unmarkedUnits,
		'pledgedUnits': value.pledgedUnits,
		'totalCents': value.totalCents,
		'byQuality': CreateVaultMarketValuationStatementResponseTotalsByQualityToJSON(value.byQuality),
	};
}
