export interface CreateStorefrontHighlightRequest {
	title: string;
	coverUrl?: string | null;
	storyIds?: Array<string>;
}
export function CreateStorefrontHighlightRequestFromJSON(json: any): CreateStorefrontHighlightRequest {
	return CreateStorefrontHighlightRequestFromJSONTyped(json, false);
}
export function CreateStorefrontHighlightRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'coverUrl': json['coverUrl'] ?? undefined,
		'storyIds': json['storyIds'] ?? undefined,
	};
}
export function CreateStorefrontHighlightRequestToJSON(value?: CreateStorefrontHighlightRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'coverUrl': value.coverUrl,
		'storyIds': value.storyIds,
	};
}
