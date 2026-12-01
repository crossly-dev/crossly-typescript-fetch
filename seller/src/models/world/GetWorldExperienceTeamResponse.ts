import { GetWorldExperienceTeamResponseData, GetWorldExperienceTeamResponseDataFromJSON, GetWorldExperienceTeamResponseDataToJSON } from './GetWorldExperienceTeamResponseData.ts';
export interface GetWorldExperienceTeamResponse {
	data: GetWorldExperienceTeamResponseData;
}
export function GetWorldExperienceTeamResponseFromJSON(json: any): GetWorldExperienceTeamResponse {
	return GetWorldExperienceTeamResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceTeamResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceTeamResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceTeamResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceTeamResponseToJSON(value?: GetWorldExperienceTeamResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceTeamResponseDataToJSON(value.data),
	};
}
