import { GetShopLimitResponseData, GetShopLimitResponseDataFromJSON, GetShopLimitResponseDataToJSON } from './GetShopLimitResponseData.ts';
export interface GetShopLimitResponse {
	data: GetShopLimitResponseData;
}
export function GetShopLimitResponseFromJSON(json: any): GetShopLimitResponse {
	return GetShopLimitResponseFromJSONTyped(json, false);
}
export function GetShopLimitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopLimitResponse {
	if (json == null) return json;
	return {
		'data': GetShopLimitResponseDataFromJSON(json['data']),
	};
}
export function GetShopLimitResponseToJSON(value?: GetShopLimitResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetShopLimitResponseDataToJSON(value.data),
	};
}
