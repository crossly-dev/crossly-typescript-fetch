import { UpdateWorldAvatarLookResponseData, UpdateWorldAvatarLookResponseDataFromJSON, UpdateWorldAvatarLookResponseDataToJSON } from './UpdateWorldAvatarLookResponseData.ts';
export interface UpdateWorldAvatarLookResponse {
	data: UpdateWorldAvatarLookResponseData;
}
export function UpdateWorldAvatarLookResponseFromJSON(json: any): UpdateWorldAvatarLookResponse {
	return UpdateWorldAvatarLookResponseFromJSONTyped(json, false);
}
export function UpdateWorldAvatarLookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarLookResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldAvatarLookResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldAvatarLookResponseToJSON(value?: UpdateWorldAvatarLookResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldAvatarLookResponseDataToJSON(value.data),
	};
}
