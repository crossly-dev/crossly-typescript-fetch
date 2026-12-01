import { CreateCbxReserveResponseData, CreateCbxReserveResponseDataFromJSON, CreateCbxReserveResponseDataToJSON } from './CreateCbxReserveResponseData.ts';
export interface CreateCbxReserveResponse {
	data: CreateCbxReserveResponseData;
}
export function CreateCbxReserveResponseFromJSON(json: any): CreateCbxReserveResponse {
	return CreateCbxReserveResponseFromJSONTyped(json, false);
}
export function CreateCbxReserveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxReserveResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxReserveResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxReserveResponseToJSON(value?: CreateCbxReserveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxReserveResponseDataToJSON(value.data),
	};
}
