import { GetVaultMarketLendingStatementResponseLines, GetVaultMarketLendingStatementResponseLinesFromJSON, GetVaultMarketLendingStatementResponseLinesToJSON } from './GetVaultMarketLendingStatementResponseLines.ts';
export interface GetVaultMarketLendingStatementResponse {
	day: string;
	live: boolean;
	loans: number;
	belowFloor: number;
	unmarked: number;
	minCoverageBps?: number | null;
	lines: Array<GetVaultMarketLendingStatementResponseLines>;
	floorBps: number;
}
export function GetVaultMarketLendingStatementResponseFromJSON(json: any): GetVaultMarketLendingStatementResponse {
	return GetVaultMarketLendingStatementResponseFromJSONTyped(json, false);
}
export function GetVaultMarketLendingStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingStatementResponse {
	if (json == null) return json;
	return {
		'day': json['day'],
		'live': json['live'],
		'loans': json['loans'],
		'belowFloor': json['belowFloor'],
		'unmarked': json['unmarked'],
		'minCoverageBps': json['minCoverageBps'] ?? undefined,
		'lines': ((json['lines'] as Array<any>).map(GetVaultMarketLendingStatementResponseLinesFromJSON)),
		'floorBps': json['floorBps'],
	};
}
export function GetVaultMarketLendingStatementResponseToJSON(value?: GetVaultMarketLendingStatementResponse | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'live': value.live,
		'loans': value.loans,
		'belowFloor': value.belowFloor,
		'unmarked': value.unmarked,
		'minCoverageBps': value.minCoverageBps,
		'lines': ((value.lines as Array<any>).map(GetVaultMarketLendingStatementResponseLinesToJSON)),
		'floorBps': value.floorBps,
	};
}
