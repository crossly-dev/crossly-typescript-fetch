import { CreateBuyerRegistryResponseData, CreateBuyerRegistryResponseDataFromJSON, CreateBuyerRegistryResponseDataToJSON } from './CreateBuyerRegistryResponseData.ts';
export interface CreateBuyerRegistryResponse {
	data: CreateBuyerRegistryResponseData;
}
export function CreateBuyerRegistryResponseFromJSON(json: any): CreateBuyerRegistryResponse {
	return CreateBuyerRegistryResponseFromJSONTyped(json, false);
}
export function CreateBuyerRegistryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerRegistryResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerRegistryResponseToJSON(value?: CreateBuyerRegistryResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerRegistryResponseDataToJSON(value.data),
	};
}
