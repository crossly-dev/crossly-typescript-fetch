import { GetWorldExperienceNotificationReportResponseData, GetWorldExperienceNotificationReportResponseDataFromJSON, GetWorldExperienceNotificationReportResponseDataToJSON } from './GetWorldExperienceNotificationReportResponseData.ts';
export interface GetWorldExperienceNotificationReportResponse {
	data: GetWorldExperienceNotificationReportResponseData;
}
export function GetWorldExperienceNotificationReportResponseFromJSON(json: any): GetWorldExperienceNotificationReportResponse {
	return GetWorldExperienceNotificationReportResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceNotificationReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceNotificationReportResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceNotificationReportResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceNotificationReportResponseToJSON(value?: GetWorldExperienceNotificationReportResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceNotificationReportResponseDataToJSON(value.data),
	};
}
