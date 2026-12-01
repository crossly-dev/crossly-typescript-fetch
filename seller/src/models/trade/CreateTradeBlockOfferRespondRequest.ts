export interface CreateTradeBlockOfferRespondRequest {
	action: string;
	stripePaymentMethodId?: string | null;
	cashCents?: any | null;
	cashPayer?: CreateTradeBlockOfferRespondRequestCashPayerEnum;
	note?: string | null;
}
export enum CreateTradeBlockOfferRespondRequestCashPayerEnum {
	Responder = 'responder',
	Poster = 'poster'
}
export function CreateTradeBlockOfferRespondRequestFromJSON(json: any): CreateTradeBlockOfferRespondRequest {
	return CreateTradeBlockOfferRespondRequestFromJSONTyped(json, false);
}
export function CreateTradeBlockOfferRespondRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockOfferRespondRequest {
	if (json == null) return json;
	return {
		'action': json['action'],
		'stripePaymentMethodId': json['stripePaymentMethodId'] ?? undefined,
		'cashCents': json['cashCents'] ?? undefined,
		'cashPayer': json['cashPayer'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function CreateTradeBlockOfferRespondRequestToJSON(value?: CreateTradeBlockOfferRespondRequest | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'stripePaymentMethodId': value.stripePaymentMethodId,
		'cashCents': value.cashCents,
		'cashPayer': value.cashPayer,
		'note': value.note,
	};
}
