import { ListVaultMarketGradeToVaultItemGatesGradingRuns, ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON, ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON } from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';
export interface ListVaultMarketGradeToVaultItemGates {
	gradingRuns: ListVaultMarketGradeToVaultItemGatesGradingRuns;
}
export function ListVaultMarketGradeToVaultItemGatesFromJSON(json: any): ListVaultMarketGradeToVaultItemGates {
	return ListVaultMarketGradeToVaultItemGatesFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultItemGatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemGates {
	if (json == null) return json;
	return {
		'gradingRuns': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['gradingRuns']),
	};
}
export function ListVaultMarketGradeToVaultItemGatesToJSON(value?: ListVaultMarketGradeToVaultItemGates | null): any {
	if (value == null) return value;
	return {
		'gradingRuns': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.gradingRuns),
	};
}
