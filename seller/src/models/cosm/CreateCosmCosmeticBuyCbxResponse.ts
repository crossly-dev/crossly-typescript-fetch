import { CreateCosmCosmeticBuyCbxResponseData, CreateCosmCosmeticBuyCbxResponseDataFromJSON, CreateCosmCosmeticBuyCbxResponseDataToJSON } from './CreateCosmCosmeticBuyCbxResponseData.ts';
export interface CreateCosmCosmeticBuyCbxResponse {
	data: CreateCosmCosmeticBuyCbxResponseData;
}
export function CreateCosmCosmeticBuyCbxResponseFromJSON(json: any): CreateCosmCosmeticBuyCbxResponse {
	return CreateCosmCosmeticBuyCbxResponseFromJSONTyped(json, false);
}
export function CreateCosmCosmeticBuyCbxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticBuyCbxResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmCosmeticBuyCbxResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmCosmeticBuyCbxResponseToJSON(value?: CreateCosmCosmeticBuyCbxResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmCosmeticBuyCbxResponseDataToJSON(value.data),
	};
}
