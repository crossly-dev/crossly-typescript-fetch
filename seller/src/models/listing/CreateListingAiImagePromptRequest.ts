export interface CreateListingAiImagePromptRequest {
	listingId?: string | null;
	title?: string | null;
	brand?: string | null;
	model?: string | null;
	color?: any | null;
	material?: string | null;
	size?: string | null;
	condition?: string | null;
	category?: string | null;
	description?: string | null;
	style?: CreateListingAiImagePromptRequestStyleEnum;
	extra?: string | null;
	/** One of the listing's photos on the Crossly CDN; the model keeps that exact item. */
	referenceImageUrl?: string | null;
}
export enum CreateListingAiImagePromptRequestStyleEnum {
	Detail = 'detail',
	Studio = 'studio',
	Lifestyle = 'lifestyle',
	Flatlay = 'flatlay'
}
export function CreateListingAiImagePromptRequestFromJSON(json: any): CreateListingAiImagePromptRequest {
	return CreateListingAiImagePromptRequestFromJSONTyped(json, false);
}
export function CreateListingAiImagePromptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAiImagePromptRequest {
	if (json == null) return json;
	return {
		'listingId': json['listingId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'model': json['model'] ?? undefined,
		'color': json['color'] ?? undefined,
		'material': json['material'] ?? undefined,
		'size': json['size'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'category': json['category'] ?? undefined,
		'description': json['description'] ?? undefined,
		'style': json['style'] ?? undefined,
		'extra': json['extra'] ?? undefined,
		'referenceImageUrl': json['referenceImageUrl'] ?? undefined,
	};
}
export function CreateListingAiImagePromptRequestToJSON(value?: CreateListingAiImagePromptRequest | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
		'brand': value.brand,
		'model': value.model,
		'color': value.color,
		'material': value.material,
		'size': value.size,
		'condition': value.condition,
		'category': value.category,
		'description': value.description,
		'style': value.style,
		'extra': value.extra,
		'referenceImageUrl': value.referenceImageUrl,
	};
}
