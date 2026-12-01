import { CreateBuyerWholesaleFreightRequestResponseData, CreateBuyerWholesaleFreightRequestResponseDataFromJSON, CreateBuyerWholesaleFreightRequestResponseDataToJSON } from './CreateBuyerWholesaleFreightRequestResponseData.ts';
export interface CreateBuyerWholesaleFreightRequestResponse {
	data: CreateBuyerWholesaleFreightRequestResponseData;
}
export function CreateBuyerWholesaleFreightRequestResponseFromJSON(json: any): CreateBuyerWholesaleFreightRequestResponse {
	return CreateBuyerWholesaleFreightRequestResponseFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleFreightRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleFreightRequestResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWholesaleFreightRequestResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWholesaleFreightRequestResponseToJSON(value?: CreateBuyerWholesaleFreightRequestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWholesaleFreightRequestResponseDataToJSON(value.data),
	};
}
