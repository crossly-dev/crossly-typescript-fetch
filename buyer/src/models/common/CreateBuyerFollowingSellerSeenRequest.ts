export interface CreateBuyerFollowingSellerSeenRequest {
	/** One seller. Omit to mark every followed seller seen. */
	sellerUserId?: string;
}
export function CreateBuyerFollowingSellerSeenRequestFromJSON(json: any): CreateBuyerFollowingSellerSeenRequest {
	return CreateBuyerFollowingSellerSeenRequestFromJSONTyped(json, false);
}
export function CreateBuyerFollowingSellerSeenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFollowingSellerSeenRequest {
	if (json == null) return json;
	return {
		'sellerUserId': json['sellerUserId'] ?? undefined,
	};
}
export function CreateBuyerFollowingSellerSeenRequestToJSON(value?: CreateBuyerFollowingSellerSeenRequest | null): any {
	if (value == null) return value;
	return {
		'sellerUserId': value.sellerUserId,
	};
}
