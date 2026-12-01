import { UpdateBuyerRegistryItemResponseData, UpdateBuyerRegistryItemResponseDataFromJSON, UpdateBuyerRegistryItemResponseDataToJSON } from './UpdateBuyerRegistryItemResponseData.ts';
export interface UpdateBuyerRegistryItemResponse {
	data: UpdateBuyerRegistryItemResponseData;
}
export function UpdateBuyerRegistryItemResponseFromJSON(json: any): UpdateBuyerRegistryItemResponse {
	return UpdateBuyerRegistryItemResponseFromJSONTyped(json, false);
}
export function UpdateBuyerRegistryItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerRegistryItemResponse {
	if (json == null) return json;
	return {
		'data': UpdateBuyerRegistryItemResponseDataFromJSON(json['data']),
	};
}
export function UpdateBuyerRegistryItemResponseToJSON(value?: UpdateBuyerRegistryItemResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateBuyerRegistryItemResponseDataToJSON(value.data),
	};
}
