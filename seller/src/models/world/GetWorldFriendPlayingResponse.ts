import { GetWorldFriendPlayingResponseData, GetWorldFriendPlayingResponseDataFromJSON, GetWorldFriendPlayingResponseDataToJSON } from './GetWorldFriendPlayingResponseData.ts';
export interface GetWorldFriendPlayingResponse {
	data: GetWorldFriendPlayingResponseData;
}
export function GetWorldFriendPlayingResponseFromJSON(json: any): GetWorldFriendPlayingResponse {
	return GetWorldFriendPlayingResponseFromJSONTyped(json, false);
}
export function GetWorldFriendPlayingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFriendPlayingResponse {
	if (json == null) return json;
	return {
		'data': GetWorldFriendPlayingResponseDataFromJSON(json['data']),
	};
}
export function GetWorldFriendPlayingResponseToJSON(value?: GetWorldFriendPlayingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldFriendPlayingResponseDataToJSON(value.data),
	};
}
