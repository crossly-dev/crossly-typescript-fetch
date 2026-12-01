export interface CreateAiGenerateListingRequest {
	imageUrls: Array<string>;
	brand?: string;
	category?: string;
	condition?: string;
	notes?: string;
	model?: string;
	templateId?: string;
}
export function CreateAiGenerateListingRequestFromJSON(json: any): CreateAiGenerateListingRequest {
	return CreateAiGenerateListingRequestFromJSONTyped(json, false);
}
export function CreateAiGenerateListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiGenerateListingRequest {
	if (json == null) return json;
	return {
		'imageUrls': json['imageUrls'],
		'brand': json['brand'] ?? undefined,
		'category': json['category'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'model': json['model'] ?? undefined,
		'templateId': json['templateId'] ?? undefined,
	};
}
export function CreateAiGenerateListingRequestToJSON(value?: CreateAiGenerateListingRequest | null): any {
	if (value == null) return value;
	return {
		'imageUrls': value.imageUrls,
		'brand': value.brand,
		'category': value.category,
		'condition': value.condition,
		'notes': value.notes,
		'model': value.model,
		'templateId': value.templateId,
	};
}
