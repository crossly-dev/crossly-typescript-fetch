export interface CreateWorldPartyWishlistRequest {
	listingId?: string;
	slug?: string;
}
export function CreateWorldPartyWishlistRequestFromJSON(json: any): CreateWorldPartyWishlistRequest {
	return CreateWorldPartyWishlistRequestFromJSONTyped(json, false);
}
export function CreateWorldPartyWishlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyWishlistRequest {
	if (json == null) return json;
	return {
		'listingId': json['listingId'] ?? undefined,
		'slug': json['slug'] ?? undefined,
	};
}
export function CreateWorldPartyWishlistRequestToJSON(value?: CreateWorldPartyWishlistRequest | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'slug': value.slug,
	};
}
