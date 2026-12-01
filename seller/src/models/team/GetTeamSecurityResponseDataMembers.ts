export interface GetTeamSecurityResponseDataMembers {
	id: string;
	memberUserId: string;
	name: string;
	email?: string | null;
	/** Null = Atlas could not be asked just now. */
	hasSecondFactor?: boolean | null;
}
export function GetTeamSecurityResponseDataMembersFromJSON(json: any): GetTeamSecurityResponseDataMembers {
	return GetTeamSecurityResponseDataMembersFromJSONTyped(json, false);
}
export function GetTeamSecurityResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamSecurityResponseDataMembers {
	if (json == null) return json;
	return {
		'id': json['id'],
		'memberUserId': json['memberUserId'],
		'name': json['name'],
		'email': json['email'] ?? undefined,
		'hasSecondFactor': json['hasSecondFactor'] ?? undefined,
	};
}
export function GetTeamSecurityResponseDataMembersToJSON(value?: GetTeamSecurityResponseDataMembers | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'memberUserId': value.memberUserId,
		'name': value.name,
		'email': value.email,
		'hasSecondFactor': value.hasSecondFactor,
	};
}
