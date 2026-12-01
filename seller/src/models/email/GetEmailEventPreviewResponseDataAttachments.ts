export interface GetEmailEventPreviewResponseDataAttachments {
	filename: string;
	contentType: string;
	size: number;
}
export function GetEmailEventPreviewResponseDataAttachmentsFromJSON(json: any): GetEmailEventPreviewResponseDataAttachments {
	return GetEmailEventPreviewResponseDataAttachmentsFromJSONTyped(json, false);
}
export function GetEmailEventPreviewResponseDataAttachmentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventPreviewResponseDataAttachments {
	if (json == null) return json;
	return {
		'filename': json['filename'],
		'contentType': json['contentType'],
		'size': json['size'],
	};
}
export function GetEmailEventPreviewResponseDataAttachmentsToJSON(value?: GetEmailEventPreviewResponseDataAttachments | null): any {
	if (value == null) return value;
	return {
		'filename': value.filename,
		'contentType': value.contentType,
		'size': value.size,
	};
}
