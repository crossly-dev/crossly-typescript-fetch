import { GetBuyerHomePlaceableResponseDataItems, GetBuyerHomePlaceableResponseDataItemsFromJSON, GetBuyerHomePlaceableResponseDataItemsToJSON } from './GetBuyerHomePlaceableResponseDataItems.ts';
export interface GetBuyerHomePlaceableResponseData {
	items: Array<GetBuyerHomePlaceableResponseDataItems>;
	furniture: Array<GetBuyerHomePlaceableResponseDataItems>;
}
export function GetBuyerHomePlaceableResponseDataFromJSON(json: any): GetBuyerHomePlaceableResponseData {
	return GetBuyerHomePlaceableResponseDataFromJSONTyped(json, false);
}
export function GetBuyerHomePlaceableResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePlaceableResponseData {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(GetBuyerHomePlaceableResponseDataItemsFromJSON)),
		'furniture': ((json['furniture'] as Array<any>).map(GetBuyerHomePlaceableResponseDataItemsFromJSON)),
	};
}
export function GetBuyerHomePlaceableResponseDataToJSON(value?: GetBuyerHomePlaceableResponseData | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(GetBuyerHomePlaceableResponseDataItemsToJSON)),
		'furniture': ((value.furniture as Array<any>).map(GetBuyerHomePlaceableResponseDataItemsToJSON)),
	};
}
