export interface CreateTeamRoleResponseDataFollowing {
	/** The team member row id (the member page's id). */
	memberId: string;
	memberUserId: string;
	name: string;
	storefrontId?: string | null;
	key: string;
	storeName: string;
	/** What this grant holds on top of the role. */
	overrides: Array<string>;
}
export function CreateTeamRoleResponseDataFollowingFromJSON(json: any): CreateTeamRoleResponseDataFollowing {
	return CreateTeamRoleResponseDataFollowingFromJSONTyped(json, false);
}
export function CreateTeamRoleResponseDataFollowingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRoleResponseDataFollowing {
	if (json == null) return json;
	return {
		'memberId': json['memberId'],
		'memberUserId': json['memberUserId'],
		'name': json['name'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'key': json['key'],
		'storeName': json['storeName'],
		'overrides': json['overrides'],
	};
}
export function CreateTeamRoleResponseDataFollowingToJSON(value?: CreateTeamRoleResponseDataFollowing | null): any {
	if (value == null) return value;
	return {
		'memberId': value.memberId,
		'memberUserId': value.memberUserId,
		'name': value.name,
		'storefrontId': value.storefrontId,
		'key': value.key,
		'storeName': value.storeName,
		'overrides': value.overrides,
	};
}
