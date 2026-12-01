export interface ListWorldCollaborationsItemInvitedBy {
	displayName?: string | null;
	userId: string;
	handle?: string | null;
}
export function ListWorldCollaborationsItemInvitedByFromJSON(json: any): ListWorldCollaborationsItemInvitedBy {
	return ListWorldCollaborationsItemInvitedByFromJSONTyped(json, false);
}
export function ListWorldCollaborationsItemInvitedByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCollaborationsItemInvitedBy {
	if (json == null) return json;
	return {
		'displayName': json['displayName'] ?? undefined,
		'userId': json['userId'],
		'handle': json['handle'] ?? undefined,
	};
}
export function ListWorldCollaborationsItemInvitedByToJSON(value?: ListWorldCollaborationsItemInvitedBy | null): any {
	if (value == null) return value;
	return {
		'displayName': value.displayName,
		'userId': value.userId,
		'handle': value.handle,
	};
}
