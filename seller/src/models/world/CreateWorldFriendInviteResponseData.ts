export interface CreateWorldFriendInviteResponseData {
	invited: boolean;
}
export function CreateWorldFriendInviteResponseDataFromJSON(json: any): CreateWorldFriendInviteResponseData {
	return CreateWorldFriendInviteResponseDataFromJSONTyped(json, false);
}
export function CreateWorldFriendInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldFriendInviteResponseData {
	if (json == null) return json;
	return {
		'invited': json['invited'],
	};
}
export function CreateWorldFriendInviteResponseDataToJSON(value?: CreateWorldFriendInviteResponseData | null): any {
	if (value == null) return value;
	return {
		'invited': value.invited,
	};
}
