import { GetBuyerSellerTrustResponseData, GetBuyerSellerTrustResponseDataFromJSON, GetBuyerSellerTrustResponseDataToJSON } from './GetBuyerSellerTrustResponseData.ts';
export interface GetBuyerSellerTrustResponse {
	data: GetBuyerSellerTrustResponseData;
}
export function GetBuyerSellerTrustResponseFromJSON(json: any): GetBuyerSellerTrustResponse {
	return GetBuyerSellerTrustResponseFromJSONTyped(json, false);
}
export function GetBuyerSellerTrustResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerTrustResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerSellerTrustResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerSellerTrustResponseToJSON(value?: GetBuyerSellerTrustResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerSellerTrustResponseDataToJSON(value.data),
	};
}
