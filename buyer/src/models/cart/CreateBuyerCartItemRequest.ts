export interface CreateBuyerCartItemRequest {
	listingSlug: string;
	quantity?: number;
	/** The option (variants[].id) on a listing with options. */
	listingVariantId?: string;
	/** Where in Crossly World it was added, e.g. room:<publicSlug>. */
	via?: string;
}
export function CreateBuyerCartItemRequestFromJSON(json: any): CreateBuyerCartItemRequest {
	return CreateBuyerCartItemRequestFromJSONTyped(json, false);
}
export function CreateBuyerCartItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartItemRequest {
	if (json == null) return json;
	return {
		'listingSlug': json['listingSlug'],
		'quantity': json['quantity'] ?? undefined,
		'listingVariantId': json['listingVariantId'] ?? undefined,
		'via': json['via'] ?? undefined,
	};
}
export function CreateBuyerCartItemRequestToJSON(value?: CreateBuyerCartItemRequest | null): any {
	if (value == null) return value;
	return {
		'listingSlug': value.listingSlug,
		'quantity': value.quantity,
		'listingVariantId': value.listingVariantId,
		'via': value.via,
	};
}
