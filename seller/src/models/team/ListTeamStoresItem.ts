export interface ListTeamStoresItem {
	canInvite: boolean;
	canManage: boolean;
	id: string;
	name: string;
	status: string;
}
export function ListTeamStoresItemFromJSON(json: any): ListTeamStoresItem {
	return ListTeamStoresItemFromJSONTyped(json, false);
}
export function ListTeamStoresItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamStoresItem {
	if (json == null) return json;
	return {
		'canInvite': json['canInvite'],
		'canManage': json['canManage'],
		'id': json['id'],
		'name': json['name'],
		'status': json['status'],
	};
}
export function ListTeamStoresItemToJSON(value?: ListTeamStoresItem | null): any {
	if (value == null) return value;
	return {
		'canInvite': value.canInvite,
		'canManage': value.canManage,
		'id': value.id,
		'name': value.name,
		'status': value.status,
	};
}
