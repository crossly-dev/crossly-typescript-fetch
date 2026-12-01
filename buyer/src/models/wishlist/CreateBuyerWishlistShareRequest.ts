export interface CreateBuyerWishlistShareRequest {
	/** Replace the share link; the old one stops working. */
	resetLink?: boolean;
}
export function CreateBuyerWishlistShareRequestFromJSON(json: any): CreateBuyerWishlistShareRequest {
	return CreateBuyerWishlistShareRequestFromJSONTyped(json, false);
}
export function CreateBuyerWishlistShareRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistShareRequest {
	if (json == null) return json;
	return {
		'resetLink': json['resetLink'] ?? undefined,
	};
}
export function CreateBuyerWishlistShareRequestToJSON(value?: CreateBuyerWishlistShareRequest | null): any {
	if (value == null) return value;
	return {
		'resetLink': value.resetLink,
	};
}
