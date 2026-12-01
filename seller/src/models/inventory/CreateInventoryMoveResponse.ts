import { CreateInventoryMoveResponseData, CreateInventoryMoveResponseDataFromJSON, CreateInventoryMoveResponseDataToJSON } from './CreateInventoryMoveResponseData.ts';
export interface CreateInventoryMoveResponse {
	data: CreateInventoryMoveResponseData;
}
export function CreateInventoryMoveResponseFromJSON(json: any): CreateInventoryMoveResponse {
	return CreateInventoryMoveResponseFromJSONTyped(json, false);
}
export function CreateInventoryMoveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryMoveResponse {
	if (json == null) return json;
	return {
		'data': CreateInventoryMoveResponseDataFromJSON(json['data']),
	};
}
export function CreateInventoryMoveResponseToJSON(value?: CreateInventoryMoveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateInventoryMoveResponseDataToJSON(value.data),
	};
}
