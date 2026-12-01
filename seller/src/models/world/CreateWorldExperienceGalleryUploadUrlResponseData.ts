export interface CreateWorldExperienceGalleryUploadUrlResponseData {
	uploadUrl: string;
	publicUrl: string;
	maxBytes: number;
}
export function CreateWorldExperienceGalleryUploadUrlResponseDataFromJSON(json: any): CreateWorldExperienceGalleryUploadUrlResponseData {
	return CreateWorldExperienceGalleryUploadUrlResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceGalleryUploadUrlResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceGalleryUploadUrlResponseData {
	if (json == null) return json;
	return {
		'uploadUrl': json['uploadUrl'],
		'publicUrl': json['publicUrl'],
		'maxBytes': json['maxBytes'],
	};
}
export function CreateWorldExperienceGalleryUploadUrlResponseDataToJSON(value?: CreateWorldExperienceGalleryUploadUrlResponseData | null): any {
	if (value == null) return value;
	return {
		'uploadUrl': value.uploadUrl,
		'publicUrl': value.publicUrl,
		'maxBytes': value.maxBytes,
	};
}
