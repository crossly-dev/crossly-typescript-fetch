import { GetWorldExperienceAdReportResponseReportDaily, GetWorldExperienceAdReportResponseReportDailyFromJSON, GetWorldExperienceAdReportResponseReportDailyToJSON } from './GetWorldExperienceAdReportResponseReportDaily.ts';
import { GetWorldExperienceAdReportResponseReportTotals, GetWorldExperienceAdReportResponseReportTotalsFromJSON, GetWorldExperienceAdReportResponseReportTotalsToJSON } from './GetWorldExperienceAdReportResponseReportTotals.ts';
export interface GetWorldExperienceAdReportResponseReport {
	experienceId: string;
	days: number;
	enabled: boolean;
	shareBps: number;
	totals: GetWorldExperienceAdReportResponseReportTotals;
	daily: Array<GetWorldExperienceAdReportResponseReportDaily>;
}
export function GetWorldExperienceAdReportResponseReportFromJSON(json: any): GetWorldExperienceAdReportResponseReport {
	return GetWorldExperienceAdReportResponseReportFromJSONTyped(json, false);
}
export function GetWorldExperienceAdReportResponseReportFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdReportResponseReport {
	if (json == null) return json;
	return {
		'experienceId': json['experienceId'],
		'days': json['days'],
		'enabled': json['enabled'],
		'shareBps': json['shareBps'],
		'totals': GetWorldExperienceAdReportResponseReportTotalsFromJSON(json['totals']),
		'daily': ((json['daily'] as Array<any>).map(GetWorldExperienceAdReportResponseReportDailyFromJSON)),
	};
}
export function GetWorldExperienceAdReportResponseReportToJSON(value?: GetWorldExperienceAdReportResponseReport | null): any {
	if (value == null) return value;
	return {
		'experienceId': value.experienceId,
		'days': value.days,
		'enabled': value.enabled,
		'shareBps': value.shareBps,
		'totals': GetWorldExperienceAdReportResponseReportTotalsToJSON(value.totals),
		'daily': ((value.daily as Array<any>).map(GetWorldExperienceAdReportResponseReportDailyToJSON)),
	};
}
