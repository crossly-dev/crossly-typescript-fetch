import { CreateCosmCosmeticBuyResponseData, CreateCosmCosmeticBuyResponseDataFromJSON, CreateCosmCosmeticBuyResponseDataToJSON } from './CreateCosmCosmeticBuyResponseData.ts';
export interface CreateCosmCosmeticBuyResponse {
	data: CreateCosmCosmeticBuyResponseData;
}
export function CreateCosmCosmeticBuyResponseFromJSON(json: any): CreateCosmCosmeticBuyResponse {
	return CreateCosmCosmeticBuyResponseFromJSONTyped(json, false);
}
export function CreateCosmCosmeticBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticBuyResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmCosmeticBuyResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmCosmeticBuyResponseToJSON(value?: CreateCosmCosmeticBuyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmCosmeticBuyResponseDataToJSON(value.data),
	};
}
