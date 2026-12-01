import { CreateCbxBoostResponseData, CreateCbxBoostResponseDataFromJSON, CreateCbxBoostResponseDataToJSON } from './CreateCbxBoostResponseData.ts';
export interface CreateCbxBoostResponse {
	data: CreateCbxBoostResponseData;
}
export function CreateCbxBoostResponseFromJSON(json: any): CreateCbxBoostResponse {
	return CreateCbxBoostResponseFromJSONTyped(json, false);
}
export function CreateCbxBoostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxBoostResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxBoostResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxBoostResponseToJSON(value?: CreateCbxBoostResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxBoostResponseDataToJSON(value.data),
	};
}
