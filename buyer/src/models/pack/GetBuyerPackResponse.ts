import { ListBuyerPacksItem, ListBuyerPacksItemFromJSON, ListBuyerPacksItemToJSON } from './ListBuyerPacksItem.ts';
export interface GetBuyerPackResponse {
	data: ListBuyerPacksItem;
}
export function GetBuyerPackResponseFromJSON(json: any): GetBuyerPackResponse {
	return GetBuyerPackResponseFromJSONTyped(json, false);
}
export function GetBuyerPackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPackResponse {
	if (json == null) return json;
	return {
		'data': ListBuyerPacksItemFromJSON(json['data']),
	};
}
export function GetBuyerPackResponseToJSON(value?: GetBuyerPackResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListBuyerPacksItemToJSON(value.data),
	};
}
