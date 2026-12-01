import { UpdateProfileDocumentResponseData, UpdateProfileDocumentResponseDataFromJSON, UpdateProfileDocumentResponseDataToJSON } from './UpdateProfileDocumentResponseData.ts';
export interface UpdateProfileDocumentResponse {
	data: UpdateProfileDocumentResponseData;
}
export function UpdateProfileDocumentResponseFromJSON(json: any): UpdateProfileDocumentResponse {
	return UpdateProfileDocumentResponseFromJSONTyped(json, false);
}
export function UpdateProfileDocumentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProfileDocumentResponse {
	if (json == null) return json;
	return {
		'data': UpdateProfileDocumentResponseDataFromJSON(json['data']),
	};
}
export function UpdateProfileDocumentResponseToJSON(value?: UpdateProfileDocumentResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateProfileDocumentResponseDataToJSON(value.data),
	};
}
