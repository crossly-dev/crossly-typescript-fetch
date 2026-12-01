import { CreateInventoryStockCountApplyResponseData, CreateInventoryStockCountApplyResponseDataFromJSON, CreateInventoryStockCountApplyResponseDataToJSON } from './CreateInventoryStockCountApplyResponseData.ts';
export interface CreateInventoryStockCountApplyResponse {
	data: CreateInventoryStockCountApplyResponseData;
}
export function CreateInventoryStockCountApplyResponseFromJSON(json: any): CreateInventoryStockCountApplyResponse {
	return CreateInventoryStockCountApplyResponseFromJSONTyped(json, false);
}
export function CreateInventoryStockCountApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryStockCountApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateInventoryStockCountApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateInventoryStockCountApplyResponseToJSON(value?: CreateInventoryStockCountApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateInventoryStockCountApplyResponseDataToJSON(value.data),
	};
}
