import { GetTeamMemberResponseDataStores, GetTeamMemberResponseDataStoresFromJSON, GetTeamMemberResponseDataStoresToJSON } from './GetTeamMemberResponseDataStores.ts';
export interface ListTeamMembersItem {
	id: string;
	memberUserId: string;
	email?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	role: string;
	addedAt: string;
	lastActiveAt?: string | null;
	stores: Array<GetTeamMemberResponseDataStores>;
}
export function ListTeamMembersItemFromJSON(json: any): ListTeamMembersItem {
	return ListTeamMembersItemFromJSONTyped(json, false);
}
export function ListTeamMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamMembersItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'memberUserId': json['memberUserId'],
		'email': json['email'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'role': json['role'],
		'addedAt': json['addedAt'],
		'lastActiveAt': json['lastActiveAt'] ?? undefined,
		'stores': ((json['stores'] as Array<any>).map(GetTeamMemberResponseDataStoresFromJSON)),
	};
}
export function ListTeamMembersItemToJSON(value?: ListTeamMembersItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'memberUserId': value.memberUserId,
		'email': value.email,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'role': value.role,
		'addedAt': value.addedAt,
		'lastActiveAt': value.lastActiveAt,
		'stores': ((value.stores as Array<any>).map(GetTeamMemberResponseDataStoresToJSON)),
	};
}
