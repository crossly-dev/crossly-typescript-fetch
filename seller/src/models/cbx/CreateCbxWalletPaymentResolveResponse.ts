import { CreateCbxWalletPaymentResolveResponseData, CreateCbxWalletPaymentResolveResponseDataFromJSON, CreateCbxWalletPaymentResolveResponseDataToJSON } from './CreateCbxWalletPaymentResolveResponseData.ts';
export interface CreateCbxWalletPaymentResolveResponse {
	data: CreateCbxWalletPaymentResolveResponseData;
}
export function CreateCbxWalletPaymentResolveResponseFromJSON(json: any): CreateCbxWalletPaymentResolveResponse {
	return CreateCbxWalletPaymentResolveResponseFromJSONTyped(json, false);
}
export function CreateCbxWalletPaymentResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentResolveResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxWalletPaymentResolveResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxWalletPaymentResolveResponseToJSON(value?: CreateCbxWalletPaymentResolveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxWalletPaymentResolveResponseDataToJSON(value.data),
	};
}
