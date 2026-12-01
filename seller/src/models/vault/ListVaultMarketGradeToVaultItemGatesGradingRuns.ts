export interface ListVaultMarketGradeToVaultItemGatesGradingRuns {
	open: boolean;
	missing: Array<string>;
}
export function ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json: any): ListVaultMarketGradeToVaultItemGatesGradingRuns {
	return ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemGatesGradingRuns {
	if (json == null) return json;
	return {
		'open': json['open'],
		'missing': json['missing'],
	};
}
export function ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value?: ListVaultMarketGradeToVaultItemGatesGradingRuns | null): any {
	if (value == null) return value;
	return {
		'open': value.open,
		'missing': value.missing,
	};
}
