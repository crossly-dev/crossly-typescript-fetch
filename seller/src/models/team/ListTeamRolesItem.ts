export interface ListTeamRolesItem {
	id: string;
	name: string;
	description?: string | null;
	permissions: Array<string>;
	/** Live store grants following it. */
	followers: number;
	summary: string;
	createdAt: string;
	updatedAt: string;
}
export function ListTeamRolesItemFromJSON(json: any): ListTeamRolesItem {
	return ListTeamRolesItemFromJSONTyped(json, false);
}
export function ListTeamRolesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamRolesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'permissions': json['permissions'],
		'followers': json['followers'],
		'summary': json['summary'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListTeamRolesItemToJSON(value?: ListTeamRolesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'description': value.description,
		'permissions': value.permissions,
		'followers': value.followers,
		'summary': value.summary,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
