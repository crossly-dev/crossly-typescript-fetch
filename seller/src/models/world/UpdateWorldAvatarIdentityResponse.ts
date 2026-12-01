import { UpdateWorldAvatarIdentityResponseData, UpdateWorldAvatarIdentityResponseDataFromJSON, UpdateWorldAvatarIdentityResponseDataToJSON } from './UpdateWorldAvatarIdentityResponseData.ts';
export interface UpdateWorldAvatarIdentityResponse {
	data: UpdateWorldAvatarIdentityResponseData;
}
export function UpdateWorldAvatarIdentityResponseFromJSON(json: any): UpdateWorldAvatarIdentityResponse {
	return UpdateWorldAvatarIdentityResponseFromJSONTyped(json, false);
}
export function UpdateWorldAvatarIdentityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarIdentityResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldAvatarIdentityResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldAvatarIdentityResponseToJSON(value?: UpdateWorldAvatarIdentityResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldAvatarIdentityResponseDataToJSON(value.data),
	};
}
