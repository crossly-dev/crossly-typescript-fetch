import { CreateBuyerVaultListResponseData, CreateBuyerVaultListResponseDataFromJSON, CreateBuyerVaultListResponseDataToJSON } from './CreateBuyerVaultListResponseData.ts';
export interface CreateBuyerVaultListResponse {
	data: CreateBuyerVaultListResponseData;
}
export function CreateBuyerVaultListResponseFromJSON(json: any): CreateBuyerVaultListResponse {
	return CreateBuyerVaultListResponseFromJSONTyped(json, false);
}
export function CreateBuyerVaultListResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultListResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerVaultListResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerVaultListResponseToJSON(value?: CreateBuyerVaultListResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerVaultListResponseDataToJSON(value.data),
	};
}
