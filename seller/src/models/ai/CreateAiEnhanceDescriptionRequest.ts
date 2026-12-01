export interface CreateAiEnhanceDescriptionRequest {
	title: string;
	description?: string;
	brand?: string;
	condition?: string;
	category?: string;
	platformStyle?: string;
	templateId?: string;
}
export function CreateAiEnhanceDescriptionRequestFromJSON(json: any): CreateAiEnhanceDescriptionRequest {
	return CreateAiEnhanceDescriptionRequestFromJSONTyped(json, false);
}
export function CreateAiEnhanceDescriptionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceDescriptionRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'category': json['category'] ?? undefined,
		'platformStyle': json['platformStyle'] ?? undefined,
		'templateId': json['templateId'] ?? undefined,
	};
}
export function CreateAiEnhanceDescriptionRequestToJSON(value?: CreateAiEnhanceDescriptionRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'brand': value.brand,
		'condition': value.condition,
		'category': value.category,
		'platformStyle': value.platformStyle,
		'templateId': value.templateId,
	};
}
