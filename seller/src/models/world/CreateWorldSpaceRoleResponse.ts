import { CreateWorldSpaceRoleRequest, CreateWorldSpaceRoleRequestFromJSON, CreateWorldSpaceRoleRequestToJSON } from './CreateWorldSpaceRoleRequest.ts';
export interface CreateWorldSpaceRoleResponse {
	data: CreateWorldSpaceRoleRequest;
}
export function CreateWorldSpaceRoleResponseFromJSON(json: any): CreateWorldSpaceRoleResponse {
	return CreateWorldSpaceRoleResponseFromJSONTyped(json, false);
}
export function CreateWorldSpaceRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRoleResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldSpaceRoleRequestFromJSON(json['data']),
	};
}
export function CreateWorldSpaceRoleResponseToJSON(value?: CreateWorldSpaceRoleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldSpaceRoleRequestToJSON(value.data),
	};
}
