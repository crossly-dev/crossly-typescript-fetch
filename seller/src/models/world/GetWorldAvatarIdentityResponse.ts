import { GetWorldAvatarIdentityResponseData, GetWorldAvatarIdentityResponseDataFromJSON, GetWorldAvatarIdentityResponseDataToJSON } from './GetWorldAvatarIdentityResponseData.ts';
export interface GetWorldAvatarIdentityResponse {
	data: GetWorldAvatarIdentityResponseData;
}
export function GetWorldAvatarIdentityResponseFromJSON(json: any): GetWorldAvatarIdentityResponse {
	return GetWorldAvatarIdentityResponseFromJSONTyped(json, false);
}
export function GetWorldAvatarIdentityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarIdentityResponse {
	if (json == null) return json;
	return {
		'data': GetWorldAvatarIdentityResponseDataFromJSON(json['data']),
	};
}
export function GetWorldAvatarIdentityResponseToJSON(value?: GetWorldAvatarIdentityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldAvatarIdentityResponseDataToJSON(value.data),
	};
}
