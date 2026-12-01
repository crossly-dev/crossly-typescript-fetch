import { CreateInventoryLabelPrintResponseData, CreateInventoryLabelPrintResponseDataFromJSON, CreateInventoryLabelPrintResponseDataToJSON } from './CreateInventoryLabelPrintResponseData.ts';
export interface CreateInventoryLabelPrintResponse {
	data: CreateInventoryLabelPrintResponseData;
}
export function CreateInventoryLabelPrintResponseFromJSON(json: any): CreateInventoryLabelPrintResponse {
	return CreateInventoryLabelPrintResponseFromJSONTyped(json, false);
}
export function CreateInventoryLabelPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryLabelPrintResponse {
	if (json == null) return json;
	return {
		'data': CreateInventoryLabelPrintResponseDataFromJSON(json['data']),
	};
}
export function CreateInventoryLabelPrintResponseToJSON(value?: CreateInventoryLabelPrintResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateInventoryLabelPrintResponseDataToJSON(value.data),
	};
}
