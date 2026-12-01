export interface CreateBuyerTotalRequestRequest {
	/** The seller, from a cart line. */
	sellerUserId: string;
	/** Optional note to the seller. */
	message?: string;
}
export function CreateBuyerTotalRequestRequestFromJSON(json: any): CreateBuyerTotalRequestRequest {
	return CreateBuyerTotalRequestRequestFromJSONTyped(json, false);
}
export function CreateBuyerTotalRequestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTotalRequestRequest {
	if (json == null) return json;
	return {
		'sellerUserId': json['sellerUserId'],
		'message': json['message'] ?? undefined,
	};
}
export function CreateBuyerTotalRequestRequestToJSON(value?: CreateBuyerTotalRequestRequest | null): any {
	if (value == null) return value;
	return {
		'sellerUserId': value.sellerUserId,
		'message': value.message,
	};
}
