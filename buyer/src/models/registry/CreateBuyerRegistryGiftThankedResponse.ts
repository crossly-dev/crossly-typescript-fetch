import { CreateBuyerRegistryGiftThankedResponseData, CreateBuyerRegistryGiftThankedResponseDataFromJSON, CreateBuyerRegistryGiftThankedResponseDataToJSON } from './CreateBuyerRegistryGiftThankedResponseData.ts';
export interface CreateBuyerRegistryGiftThankedResponse {
	data: CreateBuyerRegistryGiftThankedResponseData;
}
export function CreateBuyerRegistryGiftThankedResponseFromJSON(json: any): CreateBuyerRegistryGiftThankedResponse {
	return CreateBuyerRegistryGiftThankedResponseFromJSONTyped(json, false);
}
export function CreateBuyerRegistryGiftThankedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryGiftThankedResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerRegistryGiftThankedResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerRegistryGiftThankedResponseToJSON(value?: CreateBuyerRegistryGiftThankedResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerRegistryGiftThankedResponseDataToJSON(value.data),
	};
}
