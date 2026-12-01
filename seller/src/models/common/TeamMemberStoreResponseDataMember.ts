export interface TeamMemberStoreResponseDataMember {
	id: string;
	memberUserId: string;
	email?: string | null;
	displayName?: string | null;
	role: string;
}
export function TeamMemberStoreResponseDataMemberFromJSON(json: any): TeamMemberStoreResponseDataMember {
	return TeamMemberStoreResponseDataMemberFromJSONTyped(json, false);
}
export function TeamMemberStoreResponseDataMemberFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataMember {
	if (json == null) return json;
	return {
		'id': json['id'],
		'memberUserId': json['memberUserId'],
		'email': json['email'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'role': json['role'],
	};
}
export function TeamMemberStoreResponseDataMemberToJSON(value?: TeamMemberStoreResponseDataMember | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'memberUserId': value.memberUserId,
		'email': value.email,
		'displayName': value.displayName,
		'role': value.role,
	};
}
