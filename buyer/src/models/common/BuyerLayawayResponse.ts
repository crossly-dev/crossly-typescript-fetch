import { ListBuyerLayawaysItem, ListBuyerLayawaysItemFromJSON, ListBuyerLayawaysItemToJSON } from './ListBuyerLayawaysItem.ts';
export interface BuyerLayawayResponse {
	data: ListBuyerLayawaysItem;
}
export function BuyerLayawayResponseFromJSON(json: any): BuyerLayawayResponse {
	return BuyerLayawayResponseFromJSONTyped(json, false);
}
export function BuyerLayawayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerLayawayResponse {
	if (json == null) return json;
	return {
		'data': ListBuyerLayawaysItemFromJSON(json['data']),
	};
}
export function BuyerLayawayResponseToJSON(value?: BuyerLayawayResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListBuyerLayawaysItemToJSON(value.data),
	};
}
