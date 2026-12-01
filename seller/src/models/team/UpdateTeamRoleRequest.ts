export interface UpdateTeamRoleRequest {
	name?: string;
	description?: string | null;
	permissions?: Array<string>;
}
export function UpdateTeamRoleRequestFromJSON(json: any): UpdateTeamRoleRequest {
	return UpdateTeamRoleRequestFromJSONTyped(json, false);
}
export function UpdateTeamRoleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamRoleRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'permissions': json['permissions'] ?? undefined,
	};
}
export function UpdateTeamRoleRequestToJSON(value?: UpdateTeamRoleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'permissions': value.permissions,
	};
}
