import { GetDiscountHolderResponseData, GetDiscountHolderResponseDataFromJSON, GetDiscountHolderResponseDataToJSON } from './GetDiscountHolderResponseData.ts';
export interface GetDiscountHolderResponse {
	data: GetDiscountHolderResponseData;
}
export function GetDiscountHolderResponseFromJSON(json: any): GetDiscountHolderResponse {
	return GetDiscountHolderResponseFromJSONTyped(json, false);
}
export function GetDiscountHolderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountHolderResponse {
	if (json == null) return json;
	return {
		'data': GetDiscountHolderResponseDataFromJSON(json['data']),
	};
}
export function GetDiscountHolderResponseToJSON(value?: GetDiscountHolderResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDiscountHolderResponseDataToJSON(value.data),
	};
}
