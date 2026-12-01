export interface CreateTeamRoleRequest {
	name: string;
	permissions: Array<string>;
	description?: string | null;
}
export function CreateTeamRoleRequestFromJSON(json: any): CreateTeamRoleRequest {
	return CreateTeamRoleRequestFromJSONTyped(json, false);
}
export function CreateTeamRoleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRoleRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'permissions': json['permissions'],
		'description': json['description'] ?? undefined,
	};
}
export function CreateTeamRoleRequestToJSON(value?: CreateTeamRoleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'permissions': value.permissions,
		'description': value.description,
	};
}
