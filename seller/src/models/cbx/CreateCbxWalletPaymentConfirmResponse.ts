import { CreateCbxWalletPaymentConfirmResponseData, CreateCbxWalletPaymentConfirmResponseDataFromJSON, CreateCbxWalletPaymentConfirmResponseDataToJSON } from './CreateCbxWalletPaymentConfirmResponseData.ts';
export interface CreateCbxWalletPaymentConfirmResponse {
	data: CreateCbxWalletPaymentConfirmResponseData;
}
export function CreateCbxWalletPaymentConfirmResponseFromJSON(json: any): CreateCbxWalletPaymentConfirmResponse {
	return CreateCbxWalletPaymentConfirmResponseFromJSONTyped(json, false);
}
export function CreateCbxWalletPaymentConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentConfirmResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxWalletPaymentConfirmResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxWalletPaymentConfirmResponseToJSON(value?: CreateCbxWalletPaymentConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxWalletPaymentConfirmResponseDataToJSON(value.data),
	};
}
