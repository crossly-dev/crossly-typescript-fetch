import { GetTeamRoleResponseData, GetTeamRoleResponseDataFromJSON, GetTeamRoleResponseDataToJSON } from './GetTeamRoleResponseData.ts';
export interface GetTeamRoleResponse {
	data: GetTeamRoleResponseData;
}
export function GetTeamRoleResponseFromJSON(json: any): GetTeamRoleResponse {
	return GetTeamRoleResponseFromJSONTyped(json, false);
}
export function GetTeamRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamRoleResponse {
	if (json == null) return json;
	return {
		'data': GetTeamRoleResponseDataFromJSON(json['data']),
	};
}
export function GetTeamRoleResponseToJSON(value?: GetTeamRoleResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTeamRoleResponseDataToJSON(value.data),
	};
}
