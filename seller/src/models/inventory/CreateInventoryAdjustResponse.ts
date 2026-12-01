import { CreateInventoryAdjustResponseData, CreateInventoryAdjustResponseDataFromJSON, CreateInventoryAdjustResponseDataToJSON } from './CreateInventoryAdjustResponseData.ts';
export interface CreateInventoryAdjustResponse {
	data: CreateInventoryAdjustResponseData;
}
export function CreateInventoryAdjustResponseFromJSON(json: any): CreateInventoryAdjustResponse {
	return CreateInventoryAdjustResponseFromJSONTyped(json, false);
}
export function CreateInventoryAdjustResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryAdjustResponse {
	if (json == null) return json;
	return {
		'data': CreateInventoryAdjustResponseDataFromJSON(json['data']),
	};
}
export function CreateInventoryAdjustResponseToJSON(value?: CreateInventoryAdjustResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateInventoryAdjustResponseDataToJSON(value.data),
	};
}
