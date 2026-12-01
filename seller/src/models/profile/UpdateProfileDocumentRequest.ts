export interface UpdateProfileDocumentRequest {
	document: { [key: string]: any; };
}
export function UpdateProfileDocumentRequestFromJSON(json: any): UpdateProfileDocumentRequest {
	return UpdateProfileDocumentRequestFromJSONTyped(json, false);
}
export function UpdateProfileDocumentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProfileDocumentRequest {
	if (json == null) return json;
	return {
		'document': json['document'],
	};
}
export function UpdateProfileDocumentRequestToJSON(value?: UpdateProfileDocumentRequest | null): any {
	if (value == null) return value;
	return {
		'document': value.document,
	};
}
