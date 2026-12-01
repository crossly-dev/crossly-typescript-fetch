import { GetWorldExperienceNotificationOptInResponseData, GetWorldExperienceNotificationOptInResponseDataFromJSON, GetWorldExperienceNotificationOptInResponseDataToJSON } from './GetWorldExperienceNotificationOptInResponseData.ts';
export interface GetWorldExperienceNotificationOptInResponse {
	data: GetWorldExperienceNotificationOptInResponseData;
}
export function GetWorldExperienceNotificationOptInResponseFromJSON(json: any): GetWorldExperienceNotificationOptInResponse {
	return GetWorldExperienceNotificationOptInResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceNotificationOptInResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceNotificationOptInResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceNotificationOptInResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceNotificationOptInResponseToJSON(value?: GetWorldExperienceNotificationOptInResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceNotificationOptInResponseDataToJSON(value.data),
	};
}
