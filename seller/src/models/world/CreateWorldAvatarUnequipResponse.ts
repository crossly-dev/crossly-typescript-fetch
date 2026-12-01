import { CreateWorldAvatarUnequipResponseData, CreateWorldAvatarUnequipResponseDataFromJSON, CreateWorldAvatarUnequipResponseDataToJSON } from './CreateWorldAvatarUnequipResponseData.ts';
export interface CreateWorldAvatarUnequipResponse {
	data: CreateWorldAvatarUnequipResponseData;
}
export function CreateWorldAvatarUnequipResponseFromJSON(json: any): CreateWorldAvatarUnequipResponse {
	return CreateWorldAvatarUnequipResponseFromJSONTyped(json, false);
}
export function CreateWorldAvatarUnequipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarUnequipResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldAvatarUnequipResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldAvatarUnequipResponseToJSON(value?: CreateWorldAvatarUnequipResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldAvatarUnequipResponseDataToJSON(value.data),
	};
}
