import { CreateEmbedKeyResponseData, CreateEmbedKeyResponseDataFromJSON, CreateEmbedKeyResponseDataToJSON } from './CreateEmbedKeyResponseData.ts';
export interface CreateEmbedKeyResponse {
	data: CreateEmbedKeyResponseData;
}
export function CreateEmbedKeyResponseFromJSON(json: any): CreateEmbedKeyResponse {
	return CreateEmbedKeyResponseFromJSONTyped(json, false);
}
export function CreateEmbedKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmbedKeyResponse {
	if (json == null) return json;
	return {
		'data': CreateEmbedKeyResponseDataFromJSON(json['data']),
	};
}
export function CreateEmbedKeyResponseToJSON(value?: CreateEmbedKeyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateEmbedKeyResponseDataToJSON(value.data),
	};
}
