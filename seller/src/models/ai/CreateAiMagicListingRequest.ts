export interface CreateAiMagicListingRequest {
	imagesBase64: Array<string>;
	brandHint?: string;
	conditionHint?: string;
}
export function CreateAiMagicListingRequestFromJSON(json: any): CreateAiMagicListingRequest {
	return CreateAiMagicListingRequestFromJSONTyped(json, false);
}
export function CreateAiMagicListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiMagicListingRequest {
	if (json == null) return json;
	return {
		'imagesBase64': json['imagesBase64'],
		'brandHint': json['brandHint'] ?? undefined,
		'conditionHint': json['conditionHint'] ?? undefined,
	};
}
export function CreateAiMagicListingRequestToJSON(value?: CreateAiMagicListingRequest | null): any {
	if (value == null) return value;
	return {
		'imagesBase64': value.imagesBase64,
		'brandHint': value.brandHint,
		'conditionHint': value.conditionHint,
	};
}
