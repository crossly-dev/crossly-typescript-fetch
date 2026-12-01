import { CreateWorldAvatarEquipResponseData, CreateWorldAvatarEquipResponseDataFromJSON, CreateWorldAvatarEquipResponseDataToJSON } from './CreateWorldAvatarEquipResponseData.ts';
export interface CreateWorldAvatarEquipResponse {
	data: CreateWorldAvatarEquipResponseData;
}
export function CreateWorldAvatarEquipResponseFromJSON(json: any): CreateWorldAvatarEquipResponse {
	return CreateWorldAvatarEquipResponseFromJSONTyped(json, false);
}
export function CreateWorldAvatarEquipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldAvatarEquipResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldAvatarEquipResponseToJSON(value?: CreateWorldAvatarEquipResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldAvatarEquipResponseDataToJSON(value.data),
	};
}
