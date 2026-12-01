import { DeleteTeamRoleResponseData, DeleteTeamRoleResponseDataFromJSON, DeleteTeamRoleResponseDataToJSON } from './DeleteTeamRoleResponseData.ts';
export interface DeleteTeamRoleResponse {
	data: DeleteTeamRoleResponseData;
}
export function DeleteTeamRoleResponseFromJSON(json: any): DeleteTeamRoleResponse {
	return DeleteTeamRoleResponseFromJSONTyped(json, false);
}
export function DeleteTeamRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteTeamRoleResponse {
	if (json == null) return json;
	return {
		'data': DeleteTeamRoleResponseDataFromJSON(json['data']),
	};
}
export function DeleteTeamRoleResponseToJSON(value?: DeleteTeamRoleResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteTeamRoleResponseDataToJSON(value.data),
	};
}
