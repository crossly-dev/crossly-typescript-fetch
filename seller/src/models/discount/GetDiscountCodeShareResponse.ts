import { GetDiscountCodeShareResponseData, GetDiscountCodeShareResponseDataFromJSON, GetDiscountCodeShareResponseDataToJSON } from './GetDiscountCodeShareResponseData.ts';
export interface GetDiscountCodeShareResponse {
	data: GetDiscountCodeShareResponseData;
}
export function GetDiscountCodeShareResponseFromJSON(json: any): GetDiscountCodeShareResponse {
	return GetDiscountCodeShareResponseFromJSONTyped(json, false);
}
export function GetDiscountCodeShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountCodeShareResponse {
	if (json == null) return json;
	return {
		'data': GetDiscountCodeShareResponseDataFromJSON(json['data']),
	};
}
export function GetDiscountCodeShareResponseToJSON(value?: GetDiscountCodeShareResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDiscountCodeShareResponseDataToJSON(value.data),
	};
}
