import { GetWorldAvatarBasicResponseData, GetWorldAvatarBasicResponseDataFromJSON, GetWorldAvatarBasicResponseDataToJSON } from './GetWorldAvatarBasicResponseData.ts';
export interface GetWorldAvatarBasicResponse {
	data: GetWorldAvatarBasicResponseData;
}
export function GetWorldAvatarBasicResponseFromJSON(json: any): GetWorldAvatarBasicResponse {
	return GetWorldAvatarBasicResponseFromJSONTyped(json, false);
}
export function GetWorldAvatarBasicResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarBasicResponse {
	if (json == null) return json;
	return {
		'data': GetWorldAvatarBasicResponseDataFromJSON(json['data']),
	};
}
export function GetWorldAvatarBasicResponseToJSON(value?: GetWorldAvatarBasicResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldAvatarBasicResponseDataToJSON(value.data),
	};
}
