export interface GetInboxAssigneeResponseAssignees {
	userId: string;
	displayName?: string | null;
	email?: string | null;
	avatarUrl?: string | null;
	/** The business owner (the account the conversations belong to). */
	isOwner: boolean;
}
export function GetInboxAssigneeResponseAssigneesFromJSON(json: any): GetInboxAssigneeResponseAssignees {
	return GetInboxAssigneeResponseAssigneesFromJSONTyped(json, false);
}
export function GetInboxAssigneeResponseAssigneesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxAssigneeResponseAssignees {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'displayName': json['displayName'] ?? undefined,
		'email': json['email'] ?? undefined,
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'isOwner': json['isOwner'],
	};
}
export function GetInboxAssigneeResponseAssigneesToJSON(value?: GetInboxAssigneeResponseAssignees | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'displayName': value.displayName,
		'email': value.email,
		'avatarUrl': value.avatarUrl,
		'isOwner': value.isOwner,
	};
}
