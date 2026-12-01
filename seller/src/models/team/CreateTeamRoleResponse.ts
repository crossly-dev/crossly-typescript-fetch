import { CreateTeamRoleResponseData, CreateTeamRoleResponseDataFromJSON, CreateTeamRoleResponseDataToJSON } from './CreateTeamRoleResponseData.ts';
export interface CreateTeamRoleResponse {
	data: CreateTeamRoleResponseData;
}
export function CreateTeamRoleResponseFromJSON(json: any): CreateTeamRoleResponse {
	return CreateTeamRoleResponseFromJSONTyped(json, false);
}
export function CreateTeamRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRoleResponse {
	if (json == null) return json;
	return {
		'data': CreateTeamRoleResponseDataFromJSON(json['data']),
	};
}
export function CreateTeamRoleResponseToJSON(value?: CreateTeamRoleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTeamRoleResponseDataToJSON(value.data),
	};
}
