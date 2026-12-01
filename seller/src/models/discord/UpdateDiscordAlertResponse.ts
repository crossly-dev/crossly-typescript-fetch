import { UpdateDiscordAlertResponseData, UpdateDiscordAlertResponseDataFromJSON, UpdateDiscordAlertResponseDataToJSON } from './UpdateDiscordAlertResponseData.ts';
export interface UpdateDiscordAlertResponse {
	data: UpdateDiscordAlertResponseData;
}
export function UpdateDiscordAlertResponseFromJSON(json: any): UpdateDiscordAlertResponse {
	return UpdateDiscordAlertResponseFromJSONTyped(json, false);
}
export function UpdateDiscordAlertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscordAlertResponse {
	if (json == null) return json;
	return {
		'data': UpdateDiscordAlertResponseDataFromJSON(json['data']),
	};
}
export function UpdateDiscordAlertResponseToJSON(value?: UpdateDiscordAlertResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateDiscordAlertResponseDataToJSON(value.data),
	};
}
