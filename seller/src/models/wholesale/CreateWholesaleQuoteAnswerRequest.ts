import { CreateWholesaleQuoteAnswerRequestItems, CreateWholesaleQuoteAnswerRequestItemsFromJSON, CreateWholesaleQuoteAnswerRequestItemsToJSON } from './CreateWholesaleQuoteAnswerRequestItems.ts';
export interface CreateWholesaleQuoteAnswerRequest {
	/** A price per item; an item left out is not quoted (the buyer cannot accept it). */
	items: Array<CreateWholesaleQuoteAnswerRequestItems>;
	/** ISO date-time the quoted prices hold until: in the future, at most 90 days out. */
	expiresAt: string;
	note?: string;
}
export function CreateWholesaleQuoteAnswerRequestFromJSON(json: any): CreateWholesaleQuoteAnswerRequest {
	return CreateWholesaleQuoteAnswerRequestFromJSONTyped(json, false);
}
export function CreateWholesaleQuoteAnswerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleQuoteAnswerRequest {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(CreateWholesaleQuoteAnswerRequestItemsFromJSON)),
		'expiresAt': json['expiresAt'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateWholesaleQuoteAnswerRequestToJSON(value?: CreateWholesaleQuoteAnswerRequest | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(CreateWholesaleQuoteAnswerRequestItemsToJSON)),
		'expiresAt': value.expiresAt,
		'note': value.note,
	};
}
