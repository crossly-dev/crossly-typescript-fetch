import { CreateBuyerWholesaleUploadValidateResponseData, CreateBuyerWholesaleUploadValidateResponseDataFromJSON, CreateBuyerWholesaleUploadValidateResponseDataToJSON } from './CreateBuyerWholesaleUploadValidateResponseData.ts';
export interface CreateBuyerWholesaleUploadValidateResponse {
	data: CreateBuyerWholesaleUploadValidateResponseData;
}
export function CreateBuyerWholesaleUploadValidateResponseFromJSON(json: any): CreateBuyerWholesaleUploadValidateResponse {
	return CreateBuyerWholesaleUploadValidateResponseFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleUploadValidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleUploadValidateResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWholesaleUploadValidateResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWholesaleUploadValidateResponseToJSON(value?: CreateBuyerWholesaleUploadValidateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWholesaleUploadValidateResponseDataToJSON(value.data),
	};
}
