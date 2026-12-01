import { GetTeamMemberResponseData, GetTeamMemberResponseDataFromJSON, GetTeamMemberResponseDataToJSON } from './GetTeamMemberResponseData.ts';
export interface GetTeamMemberResponse {
	data: GetTeamMemberResponseData;
}
export function GetTeamMemberResponseFromJSON(json: any): GetTeamMemberResponse {
	return GetTeamMemberResponseFromJSONTyped(json, false);
}
export function GetTeamMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberResponse {
	if (json == null) return json;
	return {
		'data': GetTeamMemberResponseDataFromJSON(json['data']),
	};
}
export function GetTeamMemberResponseToJSON(value?: GetTeamMemberResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTeamMemberResponseDataToJSON(value.data),
	};
}
