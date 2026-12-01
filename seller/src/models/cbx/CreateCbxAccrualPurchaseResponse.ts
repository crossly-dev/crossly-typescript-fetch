import { CreateCbxAccrualPurchaseResponseData, CreateCbxAccrualPurchaseResponseDataFromJSON, CreateCbxAccrualPurchaseResponseDataToJSON } from './CreateCbxAccrualPurchaseResponseData.ts';
export interface CreateCbxAccrualPurchaseResponse {
	data: CreateCbxAccrualPurchaseResponseData;
}
export function CreateCbxAccrualPurchaseResponseFromJSON(json: any): CreateCbxAccrualPurchaseResponse {
	return CreateCbxAccrualPurchaseResponseFromJSONTyped(json, false);
}
export function CreateCbxAccrualPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualPurchaseResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxAccrualPurchaseResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxAccrualPurchaseResponseToJSON(value?: CreateCbxAccrualPurchaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxAccrualPurchaseResponseDataToJSON(value.data),
	};
}
