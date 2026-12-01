export interface CreateAiEnhanceListingRequest {
	title: string;
	description: string;
	category?: string;
	brand?: string;
	condition?: string;
	imageBase64?: string;
}
export function CreateAiEnhanceListingRequestFromJSON(json: any): CreateAiEnhanceListingRequest {
	return CreateAiEnhanceListingRequestFromJSONTyped(json, false);
}
export function CreateAiEnhanceListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceListingRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'],
		'category': json['category'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'imageBase64': json['imageBase64'] ?? undefined,
	};
}
export function CreateAiEnhanceListingRequestToJSON(value?: CreateAiEnhanceListingRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'category': value.category,
		'brand': value.brand,
		'condition': value.condition,
		'imageBase64': value.imageBase64,
	};
}
