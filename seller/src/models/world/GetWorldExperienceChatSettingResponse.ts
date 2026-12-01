import { GetWorldExperienceChatSettingResponseData, GetWorldExperienceChatSettingResponseDataFromJSON, GetWorldExperienceChatSettingResponseDataToJSON } from './GetWorldExperienceChatSettingResponseData.ts';
export interface GetWorldExperienceChatSettingResponse {
	data: GetWorldExperienceChatSettingResponseData;
}
export function GetWorldExperienceChatSettingResponseFromJSON(json: any): GetWorldExperienceChatSettingResponse {
	return GetWorldExperienceChatSettingResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceChatSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceChatSettingResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceChatSettingResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceChatSettingResponseToJSON(value?: GetWorldExperienceChatSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceChatSettingResponseDataToJSON(value.data),
	};
}
