export interface CreateListingAiImageResponse {
	url: string;
	prompt: string;
	provider: string;
	model: string;
	listingId?: string | null;
	/** Always true — the image is recorded as AI-generated. */
	aiGenerated: boolean;
}
export function CreateListingAiImageResponseFromJSON(json: any): CreateListingAiImageResponse {
	return CreateListingAiImageResponseFromJSONTyped(json, false);
}
export function CreateListingAiImageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAiImageResponse {
	if (json == null) return json;
	return {
		'url': json['url'],
		'prompt': json['prompt'],
		'provider': json['provider'],
		'model': json['model'],
		'listingId': json['listingId'] ?? undefined,
		'aiGenerated': json['aiGenerated'],
	};
}
export function CreateListingAiImageResponseToJSON(value?: CreateListingAiImageResponse | null): any {
	if (value == null) return value;
	return {
		'url': value.url,
		'prompt': value.prompt,
		'provider': value.provider,
		'model': value.model,
		'listingId': value.listingId,
		'aiGenerated': value.aiGenerated,
	};
}
