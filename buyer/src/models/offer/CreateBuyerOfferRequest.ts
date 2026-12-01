export interface CreateBuyerOfferRequest {
	listingSlug: string;
	amountCents: number;
	message?: string;
}
export function CreateBuyerOfferRequestFromJSON(json: any): CreateBuyerOfferRequest {
	return CreateBuyerOfferRequestFromJSONTyped(json, false);
}
export function CreateBuyerOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferRequest {
	if (json == null) return json;
	return {
		'listingSlug': json['listingSlug'],
		'amountCents': json['amountCents'],
		'message': json['message'] ?? undefined,
	};
}
export function CreateBuyerOfferRequestToJSON(value?: CreateBuyerOfferRequest | null): any {
	if (value == null) return value;
	return {
		'listingSlug': value.listingSlug,
		'amountCents': value.amountCents,
		'message': value.message,
	};
}
