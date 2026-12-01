export interface CreateWorldFriendInviteRequest {
	slug: string;
}
export function CreateWorldFriendInviteRequestFromJSON(json: any): CreateWorldFriendInviteRequest {
	return CreateWorldFriendInviteRequestFromJSONTyped(json, false);
}
export function CreateWorldFriendInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldFriendInviteRequest {
	if (json == null) return json;
	return {
		'slug': json['slug'],
	};
}
export function CreateWorldFriendInviteRequestToJSON(value?: CreateWorldFriendInviteRequest | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
	};
}
