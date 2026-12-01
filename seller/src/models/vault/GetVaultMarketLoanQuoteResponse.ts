import { GetVaultMarketAdvanceQuoteResponseUnit, GetVaultMarketAdvanceQuoteResponseUnitFromJSON, GetVaultMarketAdvanceQuoteResponseUnitToJSON } from './GetVaultMarketAdvanceQuoteResponseUnit.ts';
import { ListVaultMarketGradeToVaultItemGatesGradingRuns, ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON, ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON } from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';
export interface GetVaultMarketLoanQuoteResponse {
	liquidationLtvBps: number;
	poolAprBps?: number | null;
	member: boolean;
	memberDiscountBps: number;
	aprBps?: number | null;
	poolRoomCents: number;
	minCents: number;
	gate: ListVaultMarketGradeToVaultItemGatesGradingRuns;
	units: Array<GetVaultMarketAdvanceQuoteResponseUnit>;
	maxCents: number;
	availableCents: number;
}
export function GetVaultMarketLoanQuoteResponseFromJSON(json: any): GetVaultMarketLoanQuoteResponse {
	return GetVaultMarketLoanQuoteResponseFromJSONTyped(json, false);
}
export function GetVaultMarketLoanQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLoanQuoteResponse {
	if (json == null) return json;
	return {
		'liquidationLtvBps': json['liquidationLtvBps'],
		'poolAprBps': json['poolAprBps'] ?? undefined,
		'member': json['member'],
		'memberDiscountBps': json['memberDiscountBps'],
		'aprBps': json['aprBps'] ?? undefined,
		'poolRoomCents': json['poolRoomCents'],
		'minCents': json['minCents'],
		'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['gate']),
		'units': ((json['units'] as Array<any>).map(GetVaultMarketAdvanceQuoteResponseUnitFromJSON)),
		'maxCents': json['maxCents'],
		'availableCents': json['availableCents'],
	};
}
export function GetVaultMarketLoanQuoteResponseToJSON(value?: GetVaultMarketLoanQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'liquidationLtvBps': value.liquidationLtvBps,
		'poolAprBps': value.poolAprBps,
		'member': value.member,
		'memberDiscountBps': value.memberDiscountBps,
		'aprBps': value.aprBps,
		'poolRoomCents': value.poolRoomCents,
		'minCents': value.minCents,
		'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.gate),
		'units': ((value.units as Array<any>).map(GetVaultMarketAdvanceQuoteResponseUnitToJSON)),
		'maxCents': value.maxCents,
		'availableCents': value.availableCents,
	};
}
