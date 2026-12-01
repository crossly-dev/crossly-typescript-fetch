import { GetWorldExperienceMaturityResponseData, GetWorldExperienceMaturityResponseDataFromJSON, GetWorldExperienceMaturityResponseDataToJSON } from './GetWorldExperienceMaturityResponseData.ts';
export interface GetWorldExperienceMaturityResponse {
	data: GetWorldExperienceMaturityResponseData;
}
export function GetWorldExperienceMaturityResponseFromJSON(json: any): GetWorldExperienceMaturityResponse {
	return GetWorldExperienceMaturityResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceMaturityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMaturityResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceMaturityResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceMaturityResponseToJSON(value?: GetWorldExperienceMaturityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceMaturityResponseDataToJSON(value.data),
	};
}
