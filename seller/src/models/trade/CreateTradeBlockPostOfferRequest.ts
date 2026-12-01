import { exists } from '../../runtime.ts';
import { CreateTradeBlockPostOfferRequestFromItems, CreateTradeBlockPostOfferRequestFromItemsFromJSON, CreateTradeBlockPostOfferRequestFromItemsToJSON } from './CreateTradeBlockPostOfferRequestFromItems.ts';
export interface CreateTradeBlockPostOfferRequest {
	proposerStripePaymentMethodId?: string | null;
	cashCents?: any | null;
	cashPayer?: CreateTradeBlockPostOfferRequestCashPayerEnum;
	note?: string | null;
	fromItems?: Array<CreateTradeBlockPostOfferRequestFromItems>;
	toItems?: Array<CreateTradeBlockPostOfferRequestFromItems>;
}
export enum CreateTradeBlockPostOfferRequestCashPayerEnum {
	Responder = 'responder',
	Poster = 'poster'
}
export function CreateTradeBlockPostOfferRequestFromJSON(json: any): CreateTradeBlockPostOfferRequest {
	return CreateTradeBlockPostOfferRequestFromJSONTyped(json, false);
}
export function CreateTradeBlockPostOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockPostOfferRequest {
	if (json == null) return json;
	return {
		'proposerStripePaymentMethodId': json['proposerStripePaymentMethodId'] ?? undefined,
		'cashCents': json['cashCents'] ?? undefined,
		'cashPayer': json['cashPayer'] ?? undefined,
		'note': json['note'] ?? undefined,
		'fromItems': !exists(json, 'fromItems') ? undefined : ((json['fromItems'] as Array<any>).map(CreateTradeBlockPostOfferRequestFromItemsFromJSON)),
		'toItems': !exists(json, 'toItems') ? undefined : ((json['toItems'] as Array<any>).map(CreateTradeBlockPostOfferRequestFromItemsFromJSON)),
	};
}
export function CreateTradeBlockPostOfferRequestToJSON(value?: CreateTradeBlockPostOfferRequest | null): any {
	if (value == null) return value;
	return {
		'proposerStripePaymentMethodId': value.proposerStripePaymentMethodId,
		'cashCents': value.cashCents,
		'cashPayer': value.cashPayer,
		'note': value.note,
		'fromItems': value.fromItems === undefined ? undefined : ((value.fromItems as Array<any>).map(CreateTradeBlockPostOfferRequestFromItemsToJSON)),
		'toItems': value.toItems === undefined ? undefined : ((value.toItems as Array<any>).map(CreateTradeBlockPostOfferRequestFromItemsToJSON)),
	};
}
