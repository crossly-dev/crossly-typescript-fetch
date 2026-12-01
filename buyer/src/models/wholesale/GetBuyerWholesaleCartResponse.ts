import { GetBuyerWholesaleCartResponseData, GetBuyerWholesaleCartResponseDataFromJSON, GetBuyerWholesaleCartResponseDataToJSON } from './GetBuyerWholesaleCartResponseData.ts';
export interface GetBuyerWholesaleCartResponse {
	data: GetBuyerWholesaleCartResponseData;
}
export function GetBuyerWholesaleCartResponseFromJSON(json: any): GetBuyerWholesaleCartResponse {
	return GetBuyerWholesaleCartResponseFromJSONTyped(json, false);
}
export function GetBuyerWholesaleCartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerWholesaleCartResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerWholesaleCartResponseToJSON(value?: GetBuyerWholesaleCartResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerWholesaleCartResponseDataToJSON(value.data),
	};
}
