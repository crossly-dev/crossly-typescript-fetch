import { UpdateWorldAvatarLookResponseDataLook, UpdateWorldAvatarLookResponseDataLookFromJSON, UpdateWorldAvatarLookResponseDataLookToJSON } from './UpdateWorldAvatarLookResponseDataLook.ts';
export interface UpdateWorldAvatarLookResponseData {
	look: UpdateWorldAvatarLookResponseDataLook;
}
export function UpdateWorldAvatarLookResponseDataFromJSON(json: any): UpdateWorldAvatarLookResponseData {
	return UpdateWorldAvatarLookResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldAvatarLookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarLookResponseData {
	if (json == null) return json;
	return {
		'look': UpdateWorldAvatarLookResponseDataLookFromJSON(json['look']),
	};
}
export function UpdateWorldAvatarLookResponseDataToJSON(value?: UpdateWorldAvatarLookResponseData | null): any {
	if (value == null) return value;
	return {
		'look': UpdateWorldAvatarLookResponseDataLookToJSON(value.look),
	};
}
