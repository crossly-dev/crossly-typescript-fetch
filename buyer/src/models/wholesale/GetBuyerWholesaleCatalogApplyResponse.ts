import { GetBuyerWholesaleCatalogApplyResponseData, GetBuyerWholesaleCatalogApplyResponseDataFromJSON, GetBuyerWholesaleCatalogApplyResponseDataToJSON } from './GetBuyerWholesaleCatalogApplyResponseData.ts';
export interface GetBuyerWholesaleCatalogApplyResponse {
	data: GetBuyerWholesaleCatalogApplyResponseData;
}
export function GetBuyerWholesaleCatalogApplyResponseFromJSON(json: any): GetBuyerWholesaleCatalogApplyResponse {
	return GetBuyerWholesaleCatalogApplyResponseFromJSONTyped(json, false);
}
export function GetBuyerWholesaleCatalogApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCatalogApplyResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerWholesaleCatalogApplyResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerWholesaleCatalogApplyResponseToJSON(value?: GetBuyerWholesaleCatalogApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerWholesaleCatalogApplyResponseDataToJSON(value.data),
	};
}
