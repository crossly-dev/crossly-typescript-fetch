import { GetBuyerCheckoutUsdcResponseData, GetBuyerCheckoutUsdcResponseDataFromJSON, GetBuyerCheckoutUsdcResponseDataToJSON } from './GetBuyerCheckoutUsdcResponseData.ts';
export interface GetBuyerCheckoutUsdcResponse {
	data: GetBuyerCheckoutUsdcResponseData;
}
export function GetBuyerCheckoutUsdcResponseFromJSON(json: any): GetBuyerCheckoutUsdcResponse {
	return GetBuyerCheckoutUsdcResponseFromJSONTyped(json, false);
}
export function GetBuyerCheckoutUsdcResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCheckoutUsdcResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerCheckoutUsdcResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerCheckoutUsdcResponseToJSON(value?: GetBuyerCheckoutUsdcResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCheckoutUsdcResponseDataToJSON(value.data),
	};
}
