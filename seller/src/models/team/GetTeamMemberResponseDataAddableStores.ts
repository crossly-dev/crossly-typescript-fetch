export interface GetTeamMemberResponseDataAddableStores {
	id: string;
	name: string;
	status: string;
	key: string;
}
export function GetTeamMemberResponseDataAddableStoresFromJSON(json: any): GetTeamMemberResponseDataAddableStores {
	return GetTeamMemberResponseDataAddableStoresFromJSONTyped(json, false);
}
export function GetTeamMemberResponseDataAddableStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberResponseDataAddableStores {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'status': json['status'],
		'key': json['key'],
	};
}
export function GetTeamMemberResponseDataAddableStoresToJSON(value?: GetTeamMemberResponseDataAddableStores | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'status': value.status,
		'key': value.key,
	};
}
