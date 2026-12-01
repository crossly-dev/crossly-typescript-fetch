import { ListDiscountCodesItem, ListDiscountCodesItemFromJSON, ListDiscountCodesItemToJSON } from './ListDiscountCodesItem.ts';
export interface GetDiscountCodeResponse {
	data: ListDiscountCodesItem;
}
export function GetDiscountCodeResponseFromJSON(json: any): GetDiscountCodeResponse {
	return GetDiscountCodeResponseFromJSONTyped(json, false);
}
export function GetDiscountCodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountCodeResponse {
	if (json == null) return json;
	return {
		'data': ListDiscountCodesItemFromJSON(json['data']),
	};
}
export function GetDiscountCodeResponseToJSON(value?: GetDiscountCodeResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListDiscountCodesItemToJSON(value.data),
	};
}
