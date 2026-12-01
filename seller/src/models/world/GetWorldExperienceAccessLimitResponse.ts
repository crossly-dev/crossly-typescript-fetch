import { GetWorldExperienceAccessLimitResponseData, GetWorldExperienceAccessLimitResponseDataFromJSON, GetWorldExperienceAccessLimitResponseDataToJSON } from './GetWorldExperienceAccessLimitResponseData.ts';
export interface GetWorldExperienceAccessLimitResponse {
	data: GetWorldExperienceAccessLimitResponseData;
}
export function GetWorldExperienceAccessLimitResponseFromJSON(json: any): GetWorldExperienceAccessLimitResponse {
	return GetWorldExperienceAccessLimitResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceAccessLimitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAccessLimitResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceAccessLimitResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceAccessLimitResponseToJSON(value?: GetWorldExperienceAccessLimitResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceAccessLimitResponseDataToJSON(value.data),
	};
}
