import { ListDiscountGiftCardsItem, ListDiscountGiftCardsItemFromJSON, ListDiscountGiftCardsItemToJSON } from '../discount/ListDiscountGiftCardsItem.ts';
export interface DiscountGiftCardResponse {
	data: ListDiscountGiftCardsItem;
}
export function DiscountGiftCardResponseFromJSON(json: any): DiscountGiftCardResponse {
	return DiscountGiftCardResponseFromJSONTyped(json, false);
}
export function DiscountGiftCardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DiscountGiftCardResponse {
	if (json == null) return json;
	return {
		'data': ListDiscountGiftCardsItemFromJSON(json['data']),
	};
}
export function DiscountGiftCardResponseToJSON(value?: DiscountGiftCardResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListDiscountGiftCardsItemToJSON(value.data),
	};
}
