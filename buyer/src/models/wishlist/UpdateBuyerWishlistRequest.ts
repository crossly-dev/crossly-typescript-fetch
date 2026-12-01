export interface UpdateBuyerWishlistRequest {
	/** New name. */
	name?: string;
	/** true lets the share link open the list. */
	isPublic?: boolean;
}
export function UpdateBuyerWishlistRequestFromJSON(json: any): UpdateBuyerWishlistRequest {
	return UpdateBuyerWishlistRequestFromJSONTyped(json, false);
}
export function UpdateBuyerWishlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWishlistRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'isPublic': json['isPublic'] ?? undefined,
	};
}
export function UpdateBuyerWishlistRequestToJSON(value?: UpdateBuyerWishlistRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'isPublic': value.isPublic,
	};
}
