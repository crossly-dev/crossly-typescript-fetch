import { GetDiscordResponseData, GetDiscordResponseDataFromJSON, GetDiscordResponseDataToJSON } from './GetDiscordResponseData.ts';
export interface GetDiscordResponse {
	data: GetDiscordResponseData;
}
export function GetDiscordResponseFromJSON(json: any): GetDiscordResponse {
	return GetDiscordResponseFromJSONTyped(json, false);
}
export function GetDiscordResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscordResponse {
	if (json == null) return json;
	return {
		'data': GetDiscordResponseDataFromJSON(json['data']),
	};
}
export function GetDiscordResponseToJSON(value?: GetDiscordResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDiscordResponseDataToJSON(value.data),
	};
}
