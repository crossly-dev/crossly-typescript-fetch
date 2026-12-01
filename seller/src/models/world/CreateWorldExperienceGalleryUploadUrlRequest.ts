export interface CreateWorldExperienceGalleryUploadUrlRequest {
	kind: CreateWorldExperienceGalleryUploadUrlRequestKindEnum;
	fileName: string;
	contentType: string;
	contentLength: number;
}
export enum CreateWorldExperienceGalleryUploadUrlRequestKindEnum {
	Image = 'image',
	Video = 'video'
}
export function CreateWorldExperienceGalleryUploadUrlRequestFromJSON(json: any): CreateWorldExperienceGalleryUploadUrlRequest {
	return CreateWorldExperienceGalleryUploadUrlRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceGalleryUploadUrlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceGalleryUploadUrlRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'fileName': json['fileName'],
		'contentType': json['contentType'],
		'contentLength': json['contentLength'],
	};
}
export function CreateWorldExperienceGalleryUploadUrlRequestToJSON(value?: CreateWorldExperienceGalleryUploadUrlRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'fileName': value.fileName,
		'contentType': value.contentType,
		'contentLength': value.contentLength,
	};
}
