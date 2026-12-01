import { CreateCbxAdCreditPurchaseResponseData, CreateCbxAdCreditPurchaseResponseDataFromJSON, CreateCbxAdCreditPurchaseResponseDataToJSON } from './CreateCbxAdCreditPurchaseResponseData.ts';
export interface CreateCbxAdCreditPurchaseResponse {
	data: CreateCbxAdCreditPurchaseResponseData;
}
export function CreateCbxAdCreditPurchaseResponseFromJSON(json: any): CreateCbxAdCreditPurchaseResponse {
	return CreateCbxAdCreditPurchaseResponseFromJSONTyped(json, false);
}
export function CreateCbxAdCreditPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditPurchaseResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxAdCreditPurchaseResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxAdCreditPurchaseResponseToJSON(value?: CreateCbxAdCreditPurchaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxAdCreditPurchaseResponseDataToJSON(value.data),
	};
}
