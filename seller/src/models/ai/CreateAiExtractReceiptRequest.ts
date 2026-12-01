export interface CreateAiExtractReceiptRequest {
	imageBase64: string;
}
export function CreateAiExtractReceiptRequestFromJSON(json: any): CreateAiExtractReceiptRequest {
	return CreateAiExtractReceiptRequestFromJSONTyped(json, false);
}
export function CreateAiExtractReceiptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiExtractReceiptRequest {
	if (json == null) return json;
	return {
		'imageBase64': json['imageBase64'],
	};
}
export function CreateAiExtractReceiptRequestToJSON(value?: CreateAiExtractReceiptRequest | null): any {
	if (value == null) return value;
	return {
		'imageBase64': value.imageBase64,
	};
}
