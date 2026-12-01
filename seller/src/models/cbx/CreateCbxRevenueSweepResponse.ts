import { CreateCbxRevenueSweepResponseData, CreateCbxRevenueSweepResponseDataFromJSON, CreateCbxRevenueSweepResponseDataToJSON } from './CreateCbxRevenueSweepResponseData.ts';
export interface CreateCbxRevenueSweepResponse {
	data: CreateCbxRevenueSweepResponseData;
}
export function CreateCbxRevenueSweepResponseFromJSON(json: any): CreateCbxRevenueSweepResponse {
	return CreateCbxRevenueSweepResponseFromJSONTyped(json, false);
}
export function CreateCbxRevenueSweepResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRevenueSweepResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxRevenueSweepResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxRevenueSweepResponseToJSON(value?: CreateCbxRevenueSweepResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxRevenueSweepResponseDataToJSON(value.data),
	};
}
