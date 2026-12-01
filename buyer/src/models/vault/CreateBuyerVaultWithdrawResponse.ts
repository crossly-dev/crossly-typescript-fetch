import { CreateBuyerVaultWithdrawResponseData, CreateBuyerVaultWithdrawResponseDataFromJSON, CreateBuyerVaultWithdrawResponseDataToJSON } from './CreateBuyerVaultWithdrawResponseData.ts';
export interface CreateBuyerVaultWithdrawResponse {
	data: CreateBuyerVaultWithdrawResponseData;
}
export function CreateBuyerVaultWithdrawResponseFromJSON(json: any): CreateBuyerVaultWithdrawResponse {
	return CreateBuyerVaultWithdrawResponseFromJSONTyped(json, false);
}
export function CreateBuyerVaultWithdrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultWithdrawResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerVaultWithdrawResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerVaultWithdrawResponseToJSON(value?: CreateBuyerVaultWithdrawResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerVaultWithdrawResponseDataToJSON(value.data),
	};
}
