export interface CreateStorefrontHighlightItemRequest {
	storyIds: Array<string>;
}
export function CreateStorefrontHighlightItemRequestFromJSON(json: any): CreateStorefrontHighlightItemRequest {
	return CreateStorefrontHighlightItemRequestFromJSONTyped(json, false);
}
export function CreateStorefrontHighlightItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightItemRequest {
	if (json == null) return json;
	return {
		'storyIds': json['storyIds'],
	};
}
export function CreateStorefrontHighlightItemRequestToJSON(value?: CreateStorefrontHighlightItemRequest | null): any {
	if (value == null) return value;
	return {
		'storyIds': value.storyIds,
	};
}
