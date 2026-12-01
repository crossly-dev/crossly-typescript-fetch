import { GetTeamSecurityResponseData, GetTeamSecurityResponseDataFromJSON, GetTeamSecurityResponseDataToJSON } from './GetTeamSecurityResponseData.ts';
export interface GetTeamSecurityResponse {
	data: GetTeamSecurityResponseData;
}
export function GetTeamSecurityResponseFromJSON(json: any): GetTeamSecurityResponse {
	return GetTeamSecurityResponseFromJSONTyped(json, false);
}
export function GetTeamSecurityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamSecurityResponse {
	if (json == null) return json;
	return {
		'data': GetTeamSecurityResponseDataFromJSON(json['data']),
	};
}
export function GetTeamSecurityResponseToJSON(value?: GetTeamSecurityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTeamSecurityResponseDataToJSON(value.data),
	};
}
