import { DiscountCodeResponseData, DiscountCodeResponseDataFromJSON, DiscountCodeResponseDataToJSON } from './DiscountCodeResponseData.ts';
export interface DiscountCodeResponse {
	data: DiscountCodeResponseData;
}
export function DiscountCodeResponseFromJSON(json: any): DiscountCodeResponse {
	return DiscountCodeResponseFromJSONTyped(json, false);
}
export function DiscountCodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DiscountCodeResponse {
	if (json == null) return json;
	return {
		'data': DiscountCodeResponseDataFromJSON(json['data']),
	};
}
export function DiscountCodeResponseToJSON(value?: DiscountCodeResponse | null): any {
	if (value == null) return value;
	return {
		'data': DiscountCodeResponseDataToJSON(value.data),
	};
}
