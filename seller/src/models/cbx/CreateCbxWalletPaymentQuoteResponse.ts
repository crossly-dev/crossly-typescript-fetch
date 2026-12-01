import { CreateCbxWalletPaymentQuoteResponseData, CreateCbxWalletPaymentQuoteResponseDataFromJSON, CreateCbxWalletPaymentQuoteResponseDataToJSON } from './CreateCbxWalletPaymentQuoteResponseData.ts';
export interface CreateCbxWalletPaymentQuoteResponse {
	data: CreateCbxWalletPaymentQuoteResponseData;
}
export function CreateCbxWalletPaymentQuoteResponseFromJSON(json: any): CreateCbxWalletPaymentQuoteResponse {
	return CreateCbxWalletPaymentQuoteResponseFromJSONTyped(json, false);
}
export function CreateCbxWalletPaymentQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentQuoteResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxWalletPaymentQuoteResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxWalletPaymentQuoteResponseToJSON(value?: CreateCbxWalletPaymentQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxWalletPaymentQuoteResponseDataToJSON(value.data),
	};
}
