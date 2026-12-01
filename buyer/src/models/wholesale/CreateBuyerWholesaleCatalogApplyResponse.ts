import { CreateBuyerWholesaleCatalogApplyResponseData, CreateBuyerWholesaleCatalogApplyResponseDataFromJSON, CreateBuyerWholesaleCatalogApplyResponseDataToJSON } from './CreateBuyerWholesaleCatalogApplyResponseData.ts';
export interface CreateBuyerWholesaleCatalogApplyResponse {
	data: CreateBuyerWholesaleCatalogApplyResponseData;
}
export function CreateBuyerWholesaleCatalogApplyResponseFromJSON(json: any): CreateBuyerWholesaleCatalogApplyResponse {
	return CreateBuyerWholesaleCatalogApplyResponseFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleCatalogApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleCatalogApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWholesaleCatalogApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWholesaleCatalogApplyResponseToJSON(value?: CreateBuyerWholesaleCatalogApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWholesaleCatalogApplyResponseDataToJSON(value.data),
	};
}
