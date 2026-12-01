export interface CreateWorldPropertyPlotPhotoUploadUrlResponseData {
	uploadUrl: string;
	publicUrl: string;
	buildKey: string;
}
export function CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSON(json: any): CreateWorldPropertyPlotPhotoUploadUrlResponseData {
	return CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSONTyped(json, false);
}
export function CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotPhotoUploadUrlResponseData {
	if (json == null) return json;
	return {
		'uploadUrl': json['uploadUrl'],
		'publicUrl': json['publicUrl'],
		'buildKey': json['buildKey'],
	};
}
export function CreateWorldPropertyPlotPhotoUploadUrlResponseDataToJSON(value?: CreateWorldPropertyPlotPhotoUploadUrlResponseData | null): any {
	if (value == null) return value;
	return {
		'uploadUrl': value.uploadUrl,
		'publicUrl': value.publicUrl,
		'buildKey': value.buildKey,
	};
}
