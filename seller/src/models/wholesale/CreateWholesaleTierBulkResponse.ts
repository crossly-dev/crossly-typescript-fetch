import { CreateWholesaleTierBulkResponseData, CreateWholesaleTierBulkResponseDataFromJSON, CreateWholesaleTierBulkResponseDataToJSON } from './CreateWholesaleTierBulkResponseData.ts';
export interface CreateWholesaleTierBulkResponse {
	data: CreateWholesaleTierBulkResponseData;
}
export function CreateWholesaleTierBulkResponseFromJSON(json: any): CreateWholesaleTierBulkResponse {
	return CreateWholesaleTierBulkResponseFromJSONTyped(json, false);
}
export function CreateWholesaleTierBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleTierBulkResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleTierBulkResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleTierBulkResponseToJSON(value?: CreateWholesaleTierBulkResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleTierBulkResponseDataToJSON(value.data),
	};
}
