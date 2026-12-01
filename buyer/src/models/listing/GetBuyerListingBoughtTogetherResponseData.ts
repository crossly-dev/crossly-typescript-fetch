import { GetBuyerListingBoughtTogetherResponseDataItems, GetBuyerListingBoughtTogetherResponseDataItemsFromJSON, GetBuyerListingBoughtTogetherResponseDataItemsToJSON } from './GetBuyerListingBoughtTogetherResponseDataItems.ts';
export interface GetBuyerListingBoughtTogetherResponseData {
	mode: string;
	items: Array<GetBuyerListingBoughtTogetherResponseDataItems>;
	bundleDiscountBps: number;
}
export function GetBuyerListingBoughtTogetherResponseDataFromJSON(json: any): GetBuyerListingBoughtTogetherResponseData {
	return GetBuyerListingBoughtTogetherResponseDataFromJSONTyped(json, false);
}
export function GetBuyerListingBoughtTogetherResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBoughtTogetherResponseData {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'items': ((json['items'] as Array<any>).map(GetBuyerListingBoughtTogetherResponseDataItemsFromJSON)),
		'bundleDiscountBps': json['bundleDiscountBps'],
	};
}
export function GetBuyerListingBoughtTogetherResponseDataToJSON(value?: GetBuyerListingBoughtTogetherResponseData | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'items': ((value.items as Array<any>).map(GetBuyerListingBoughtTogetherResponseDataItemsToJSON)),
		'bundleDiscountBps': value.bundleDiscountBps,
	};
}
