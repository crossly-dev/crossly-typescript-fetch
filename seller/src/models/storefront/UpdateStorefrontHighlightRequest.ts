export interface UpdateStorefrontHighlightRequest {
	title?: string;
	coverUrl?: string | null;
}
export function UpdateStorefrontHighlightRequestFromJSON(json: any): UpdateStorefrontHighlightRequest {
	return UpdateStorefrontHighlightRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontHighlightRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontHighlightRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'coverUrl': json['coverUrl'] ?? undefined,
	};
}
export function UpdateStorefrontHighlightRequestToJSON(value?: UpdateStorefrontHighlightRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'coverUrl': value.coverUrl,
	};
}
