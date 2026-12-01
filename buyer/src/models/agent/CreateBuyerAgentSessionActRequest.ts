export interface CreateBuyerAgentSessionActRequest {
	type: CreateBuyerAgentSessionActRequestTypeEnum;
	slug?: string;
	amountCents?: number;
}
export enum CreateBuyerAgentSessionActRequestTypeEnum {
	Price = 'price',
	Offer = 'offer',
	Cart = 'cart',
	Buy = 'buy',
	Save = 'save',
	Alert = 'alert',
	Registry = 'registry',
	OfferConfirm = 'offer_confirm'
}
export function CreateBuyerAgentSessionActRequestFromJSON(json: any): CreateBuyerAgentSessionActRequest {
	return CreateBuyerAgentSessionActRequestFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionActRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActRequest {
	if (json == null) return json;
	return {
		'type': json['type'],
		'slug': json['slug'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
	};
}
export function CreateBuyerAgentSessionActRequestToJSON(value?: CreateBuyerAgentSessionActRequest | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'slug': value.slug,
		'amountCents': value.amountCents,
	};
}
