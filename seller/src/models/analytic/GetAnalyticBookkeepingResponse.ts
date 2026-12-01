import { GetAnalyticBookkeepingResponseAnnualTotals, GetAnalyticBookkeepingResponseAnnualTotalsFromJSON, GetAnalyticBookkeepingResponseAnnualTotalsToJSON } from './GetAnalyticBookkeepingResponseAnnualTotals.ts';
import { GetAnalyticBookkeepingResponseMonthlyPL, GetAnalyticBookkeepingResponseMonthlyPLFromJSON, GetAnalyticBookkeepingResponseMonthlyPLToJSON } from './GetAnalyticBookkeepingResponseMonthlyPL.ts';
import { GetAnalyticBookkeepingResponsePlatformBreakdown, GetAnalyticBookkeepingResponsePlatformBreakdownFromJSON, GetAnalyticBookkeepingResponsePlatformBreakdownToJSON } from './GetAnalyticBookkeepingResponsePlatformBreakdown.ts';
export interface GetAnalyticBookkeepingResponse {
	year: number;
	monthlyPL: Array<GetAnalyticBookkeepingResponseMonthlyPL>;
	annualTotals: GetAnalyticBookkeepingResponseAnnualTotals;
	platformBreakdown: Array<GetAnalyticBookkeepingResponsePlatformBreakdown>;
	/** Sales of the year whose price and buyer are not known yet: in no line above. "N sales pending details". */
	pendingDetailsCount: number;
	/** The books timezone the year was cut in. */
	tz: string;
}
export function GetAnalyticBookkeepingResponseFromJSON(json: any): GetAnalyticBookkeepingResponse {
	return GetAnalyticBookkeepingResponseFromJSONTyped(json, false);
}
export function GetAnalyticBookkeepingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBookkeepingResponse {
	if (json == null) return json;
	return {
		'year': json['year'],
		'monthlyPL': ((json['monthlyPL'] as Array<any>).map(GetAnalyticBookkeepingResponseMonthlyPLFromJSON)),
		'annualTotals': GetAnalyticBookkeepingResponseAnnualTotalsFromJSON(json['annualTotals']),
		'platformBreakdown': ((json['platformBreakdown'] as Array<any>).map(GetAnalyticBookkeepingResponsePlatformBreakdownFromJSON)),
		'pendingDetailsCount': json['pendingDetailsCount'],
		'tz': json['tz'],
	};
}
export function GetAnalyticBookkeepingResponseToJSON(value?: GetAnalyticBookkeepingResponse | null): any {
	if (value == null) return value;
	return {
		'year': value.year,
		'monthlyPL': ((value.monthlyPL as Array<any>).map(GetAnalyticBookkeepingResponseMonthlyPLToJSON)),
		'annualTotals': GetAnalyticBookkeepingResponseAnnualTotalsToJSON(value.annualTotals),
		'platformBreakdown': ((value.platformBreakdown as Array<any>).map(GetAnalyticBookkeepingResponsePlatformBreakdownToJSON)),
		'pendingDetailsCount': value.pendingDetailsCount,
		'tz': value.tz,
	};
}
