import { ListOrderCancelRequestsItem, ListOrderCancelRequestsItemFromJSON, ListOrderCancelRequestsItemToJSON } from './ListOrderCancelRequestsItem.ts';
export interface CreateOrderCancelRequestRespondResponse {
	request: ListOrderCancelRequestsItem;
	/** The answer reached the marketplace. */
	platformDone: boolean;
	/** What the seller still has to do on the marketplace, in a sentence; null when nothing. */
	nextStep?: string | null;
}
export function CreateOrderCancelRequestRespondResponseFromJSON(json: any): CreateOrderCancelRequestRespondResponse {
	return CreateOrderCancelRequestRespondResponseFromJSONTyped(json, false);
}
export function CreateOrderCancelRequestRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCancelRequestRespondResponse {
	if (json == null) return json;
	return {
		'request': ListOrderCancelRequestsItemFromJSON(json['request']),
		'platformDone': json['platformDone'],
		'nextStep': json['nextStep'] ?? undefined,
	};
}
export function CreateOrderCancelRequestRespondResponseToJSON(value?: CreateOrderCancelRequestRespondResponse | null): any {
	if (value == null) return value;
	return {
		'request': ListOrderCancelRequestsItemToJSON(value.request),
		'platformDone': value.platformDone,
		'nextStep': value.nextStep,
	};
}
