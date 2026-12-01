export interface GetTeamAlertRoutingResponseDataMembers {
	userId: string;
	name: string;
	email?: string | null;
}
export function GetTeamAlertRoutingResponseDataMembersFromJSON(json: any): GetTeamAlertRoutingResponseDataMembers {
	return GetTeamAlertRoutingResponseDataMembersFromJSONTyped(json, false);
}
export function GetTeamAlertRoutingResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamAlertRoutingResponseDataMembers {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'],
		'email': json['email'] ?? undefined,
	};
}
export function GetTeamAlertRoutingResponseDataMembersToJSON(value?: GetTeamAlertRoutingResponseDataMembers | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
		'email': value.email,
	};
}
