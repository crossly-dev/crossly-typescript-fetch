import { CreateInventoryUnitLookupResponseData, CreateInventoryUnitLookupResponseDataFromJSON, CreateInventoryUnitLookupResponseDataToJSON } from './CreateInventoryUnitLookupResponseData.ts';
export interface CreateInventoryUnitLookupResponse {
	data: CreateInventoryUnitLookupResponseData;
}
export function CreateInventoryUnitLookupResponseFromJSON(json: any): CreateInventoryUnitLookupResponse {
	return CreateInventoryUnitLookupResponseFromJSONTyped(json, false);
}
export function CreateInventoryUnitLookupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitLookupResponse {
	if (json == null) return json;
	return {
		'data': CreateInventoryUnitLookupResponseDataFromJSON(json['data']),
	};
}
export function CreateInventoryUnitLookupResponseToJSON(value?: CreateInventoryUnitLookupResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateInventoryUnitLookupResponseDataToJSON(value.data),
	};
}
