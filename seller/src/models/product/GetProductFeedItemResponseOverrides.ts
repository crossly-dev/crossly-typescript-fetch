import { UpdateProductFeedItemRequest, UpdateProductFeedItemRequestFromJSON, UpdateProductFeedItemRequestToJSON } from './UpdateProductFeedItemRequest.ts';
export interface GetProductFeedItemResponseOverrides {
	listingId: string;
	title?: string | null;
	fields: UpdateProductFeedItemRequest;
	updatedAt: string;
}
export function GetProductFeedItemResponseOverridesFromJSON(json: any): GetProductFeedItemResponseOverrides {
	return GetProductFeedItemResponseOverridesFromJSONTyped(json, false);
}
export function GetProductFeedItemResponseOverridesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedItemResponseOverrides {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'fields': UpdateProductFeedItemRequestFromJSON(json['fields']),
		'updatedAt': json['updatedAt'],
	};
}
export function GetProductFeedItemResponseOverridesToJSON(value?: GetProductFeedItemResponseOverrides | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
		'fields': UpdateProductFeedItemRequestToJSON(value.fields),
		'updatedAt': value.updatedAt,
	};
}
