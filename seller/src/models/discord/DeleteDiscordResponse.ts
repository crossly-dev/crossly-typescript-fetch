import { DeleteDiscordResponseData, DeleteDiscordResponseDataFromJSON, DeleteDiscordResponseDataToJSON } from './DeleteDiscordResponseData.ts';
export interface DeleteDiscordResponse {
	data: DeleteDiscordResponseData;
}
export function DeleteDiscordResponseFromJSON(json: any): DeleteDiscordResponse {
	return DeleteDiscordResponseFromJSONTyped(json, false);
}
export function DeleteDiscordResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDiscordResponse {
	if (json == null) return json;
	return {
		'data': DeleteDiscordResponseDataFromJSON(json['data']),
	};
}
export function DeleteDiscordResponseToJSON(value?: DeleteDiscordResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteDiscordResponseDataToJSON(value.data),
	};
}
