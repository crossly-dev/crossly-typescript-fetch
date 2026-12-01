import { GetWorldAvatarLoadoutResponseData, GetWorldAvatarLoadoutResponseDataFromJSON, GetWorldAvatarLoadoutResponseDataToJSON } from './GetWorldAvatarLoadoutResponseData.ts';
export interface GetWorldAvatarLoadoutResponse {
	data: GetWorldAvatarLoadoutResponseData;
}
export function GetWorldAvatarLoadoutResponseFromJSON(json: any): GetWorldAvatarLoadoutResponse {
	return GetWorldAvatarLoadoutResponseFromJSONTyped(json, false);
}
export function GetWorldAvatarLoadoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponse {
	if (json == null) return json;
	return {
		'data': GetWorldAvatarLoadoutResponseDataFromJSON(json['data']),
	};
}
export function GetWorldAvatarLoadoutResponseToJSON(value?: GetWorldAvatarLoadoutResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldAvatarLoadoutResponseDataToJSON(value.data),
	};
}
