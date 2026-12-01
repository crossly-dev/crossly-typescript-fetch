import { CreateCbxWalletVerifyResponseData, CreateCbxWalletVerifyResponseDataFromJSON, CreateCbxWalletVerifyResponseDataToJSON } from './CreateCbxWalletVerifyResponseData.ts';
export interface CreateCbxWalletVerifyResponse {
	data: CreateCbxWalletVerifyResponseData;
}
export function CreateCbxWalletVerifyResponseFromJSON(json: any): CreateCbxWalletVerifyResponse {
	return CreateCbxWalletVerifyResponseFromJSONTyped(json, false);
}
export function CreateCbxWalletVerifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletVerifyResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxWalletVerifyResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxWalletVerifyResponseToJSON(value?: CreateCbxWalletVerifyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxWalletVerifyResponseDataToJSON(value.data),
	};
}
