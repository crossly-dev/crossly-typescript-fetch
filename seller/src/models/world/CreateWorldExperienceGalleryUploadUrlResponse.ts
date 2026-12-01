import { CreateWorldExperienceGalleryUploadUrlResponseData, CreateWorldExperienceGalleryUploadUrlResponseDataFromJSON, CreateWorldExperienceGalleryUploadUrlResponseDataToJSON } from './CreateWorldExperienceGalleryUploadUrlResponseData.ts';
export interface CreateWorldExperienceGalleryUploadUrlResponse {
	data: CreateWorldExperienceGalleryUploadUrlResponseData;
}
export function CreateWorldExperienceGalleryUploadUrlResponseFromJSON(json: any): CreateWorldExperienceGalleryUploadUrlResponse {
	return CreateWorldExperienceGalleryUploadUrlResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceGalleryUploadUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceGalleryUploadUrlResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceGalleryUploadUrlResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceGalleryUploadUrlResponseToJSON(value?: CreateWorldExperienceGalleryUploadUrlResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceGalleryUploadUrlResponseDataToJSON(value.data),
	};
}
