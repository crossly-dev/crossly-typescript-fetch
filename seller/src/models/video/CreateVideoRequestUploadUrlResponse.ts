import { CreateVideoRequestUploadUrlResponseData, CreateVideoRequestUploadUrlResponseDataFromJSON, CreateVideoRequestUploadUrlResponseDataToJSON } from './CreateVideoRequestUploadUrlResponseData.ts';
export interface CreateVideoRequestUploadUrlResponse {
	data: CreateVideoRequestUploadUrlResponseData;
}
export function CreateVideoRequestUploadUrlResponseFromJSON(json: any): CreateVideoRequestUploadUrlResponse {
	return CreateVideoRequestUploadUrlResponseFromJSONTyped(json, false);
}
export function CreateVideoRequestUploadUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestUploadUrlResponse {
	if (json == null) return json;
	return {
		'data': CreateVideoRequestUploadUrlResponseDataFromJSON(json['data']),
	};
}
export function CreateVideoRequestUploadUrlResponseToJSON(value?: CreateVideoRequestUploadUrlResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateVideoRequestUploadUrlResponseDataToJSON(value.data),
	};
}
