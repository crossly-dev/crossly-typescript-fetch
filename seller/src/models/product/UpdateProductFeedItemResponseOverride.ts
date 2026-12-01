import { UpdateProductFeedItemRequest, UpdateProductFeedItemRequestFromJSON, UpdateProductFeedItemRequestToJSON } from './UpdateProductFeedItemRequest.ts';
export interface UpdateProductFeedItemResponseOverride {
	listingId: string;
	title?: string | null;
	fields: UpdateProductFeedItemRequest;
	updatedAt: string;
}
export function UpdateProductFeedItemResponseOverrideFromJSON(json: any): UpdateProductFeedItemResponseOverride {
	return UpdateProductFeedItemResponseOverrideFromJSONTyped(json, false);
}
export function UpdateProductFeedItemResponseOverrideFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductFeedItemResponseOverride {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'fields': UpdateProductFeedItemRequestFromJSON(json['fields']),
		'updatedAt': json['updatedAt'],
	};
}
export function UpdateProductFeedItemResponseOverrideToJSON(value?: UpdateProductFeedItemResponseOverride | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
		'fields': UpdateProductFeedItemRequestToJSON(value.fields),
		'updatedAt': value.updatedAt,
	};
}
