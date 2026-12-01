import { GetWorldExperienceAdReportResponseReport, GetWorldExperienceAdReportResponseReportFromJSON, GetWorldExperienceAdReportResponseReportToJSON } from './GetWorldExperienceAdReportResponseReport.ts';
export interface GetWorldExperienceAdReportResponse {
	report: GetWorldExperienceAdReportResponseReport;
}
export function GetWorldExperienceAdReportResponseFromJSON(json: any): GetWorldExperienceAdReportResponse {
	return GetWorldExperienceAdReportResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceAdReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdReportResponse {
	if (json == null) return json;
	return {
		'report': GetWorldExperienceAdReportResponseReportFromJSON(json['report']),
	};
}
export function GetWorldExperienceAdReportResponseToJSON(value?: GetWorldExperienceAdReportResponse | null): any {
	if (value == null) return value;
	return {
		'report': GetWorldExperienceAdReportResponseReportToJSON(value.report),
	};
}
