export interface CreateWorldPropertyPlotPhotoUploadUrlRequest {
	contentType: CreateWorldPropertyPlotPhotoUploadUrlRequestContentTypeEnum;
	contentLength: number;
}
export enum CreateWorldPropertyPlotPhotoUploadUrlRequestContentTypeEnum {
	Jpeg = 'image/jpeg',
	Png = 'image/png',
	Webp = 'image/webp'
}
export function CreateWorldPropertyPlotPhotoUploadUrlRequestFromJSON(json: any): CreateWorldPropertyPlotPhotoUploadUrlRequest {
	return CreateWorldPropertyPlotPhotoUploadUrlRequestFromJSONTyped(json, false);
}
export function CreateWorldPropertyPlotPhotoUploadUrlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotPhotoUploadUrlRequest {
	if (json == null) return json;
	return {
		'contentType': json['contentType'],
		'contentLength': json['contentLength'],
	};
}
export function CreateWorldPropertyPlotPhotoUploadUrlRequestToJSON(value?: CreateWorldPropertyPlotPhotoUploadUrlRequest | null): any {
	if (value == null) return value;
	return {
		'contentType': value.contentType,
		'contentLength': value.contentLength,
	};
}
