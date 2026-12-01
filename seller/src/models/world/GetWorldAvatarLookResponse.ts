import { GetWorldAvatarLookResponseData, GetWorldAvatarLookResponseDataFromJSON, GetWorldAvatarLookResponseDataToJSON } from './GetWorldAvatarLookResponseData.ts';
export interface GetWorldAvatarLookResponse {
	data: GetWorldAvatarLookResponseData;
}
export function GetWorldAvatarLookResponseFromJSON(json: any): GetWorldAvatarLookResponse {
	return GetWorldAvatarLookResponseFromJSONTyped(json, false);
}
export function GetWorldAvatarLookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLookResponse {
	if (json == null) return json;
	return {
		'data': GetWorldAvatarLookResponseDataFromJSON(json['data']),
	};
}
export function GetWorldAvatarLookResponseToJSON(value?: GetWorldAvatarLookResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldAvatarLookResponseDataToJSON(value.data),
	};
}
