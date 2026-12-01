import { ListBuyerTryOnsItem, ListBuyerTryOnsItemFromJSON, ListBuyerTryOnsItemToJSON } from '../common/ListBuyerTryOnsItem.ts';
export interface CreateBuyerListingTryOnResponse {
	data: ListBuyerTryOnsItem;
}
export function CreateBuyerListingTryOnResponseFromJSON(json: any): CreateBuyerListingTryOnResponse {
	return CreateBuyerListingTryOnResponseFromJSONTyped(json, false);
}
export function CreateBuyerListingTryOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingTryOnResponse {
	if (json == null) return json;
	return {
		'data': ListBuyerTryOnsItemFromJSON(json['data']),
	};
}
export function CreateBuyerListingTryOnResponseToJSON(value?: CreateBuyerListingTryOnResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListBuyerTryOnsItemToJSON(value.data),
	};
}
