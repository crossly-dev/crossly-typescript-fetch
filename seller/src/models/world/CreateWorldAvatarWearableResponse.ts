import { CreateWorldAvatarWearableResponseData, CreateWorldAvatarWearableResponseDataFromJSON, CreateWorldAvatarWearableResponseDataToJSON } from './CreateWorldAvatarWearableResponseData.ts';
export interface CreateWorldAvatarWearableResponse {
	data: CreateWorldAvatarWearableResponseData;
}
export function CreateWorldAvatarWearableResponseFromJSON(json: any): CreateWorldAvatarWearableResponse {
	return CreateWorldAvatarWearableResponseFromJSONTyped(json, false);
}
export function CreateWorldAvatarWearableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarWearableResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldAvatarWearableResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldAvatarWearableResponseToJSON(value?: CreateWorldAvatarWearableResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldAvatarWearableResponseDataToJSON(value.data),
	};
}
