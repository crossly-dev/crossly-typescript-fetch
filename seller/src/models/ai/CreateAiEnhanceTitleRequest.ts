export interface CreateAiEnhanceTitleRequest {
	title: string;
	brand?: string;
	category?: string;
	templateId?: string;
}
export function CreateAiEnhanceTitleRequestFromJSON(json: any): CreateAiEnhanceTitleRequest {
	return CreateAiEnhanceTitleRequestFromJSONTyped(json, false);
}
export function CreateAiEnhanceTitleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceTitleRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'brand': json['brand'] ?? undefined,
		'category': json['category'] ?? undefined,
		'templateId': json['templateId'] ?? undefined,
	};
}
export function CreateAiEnhanceTitleRequestToJSON(value?: CreateAiEnhanceTitleRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'brand': value.brand,
		'category': value.category,
		'templateId': value.templateId,
	};
}
