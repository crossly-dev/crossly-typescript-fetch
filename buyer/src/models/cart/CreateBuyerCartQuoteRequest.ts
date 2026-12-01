export interface CreateBuyerCartQuoteRequest {
	/** Seller user id → shipping service id (from a previous quote's shippingOptions). */
	shippingServiceBySeller?: { [key: string]: any; };
	/** A gift off a registry (GET /v1/buyer/registry/:token): ships to the registrant, whose address is never returned. */
	registryToken?: string;
}
export function CreateBuyerCartQuoteRequestFromJSON(json: any): CreateBuyerCartQuoteRequest {
	return CreateBuyerCartQuoteRequestFromJSONTyped(json, false);
}
export function CreateBuyerCartQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartQuoteRequest {
	if (json == null) return json;
	return {
		'shippingServiceBySeller': json['shippingServiceBySeller'] ?? undefined,
		'registryToken': json['registryToken'] ?? undefined,
	};
}
export function CreateBuyerCartQuoteRequestToJSON(value?: CreateBuyerCartQuoteRequest | null): any {
	if (value == null) return value;
	return {
		'shippingServiceBySeller': value.shippingServiceBySeller,
		'registryToken': value.registryToken,
	};
}
