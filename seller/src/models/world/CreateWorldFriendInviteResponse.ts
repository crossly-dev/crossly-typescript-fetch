import { CreateWorldFriendInviteResponseData, CreateWorldFriendInviteResponseDataFromJSON, CreateWorldFriendInviteResponseDataToJSON } from './CreateWorldFriendInviteResponseData.ts';
export interface CreateWorldFriendInviteResponse {
	data: CreateWorldFriendInviteResponseData;
}
export function CreateWorldFriendInviteResponseFromJSON(json: any): CreateWorldFriendInviteResponse {
	return CreateWorldFriendInviteResponseFromJSONTyped(json, false);
}
export function CreateWorldFriendInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldFriendInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldFriendInviteResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldFriendInviteResponseToJSON(value?: CreateWorldFriendInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldFriendInviteResponseDataToJSON(value.data),
	};
}
