import { CreateCbxSpendResponseData, CreateCbxSpendResponseDataFromJSON, CreateCbxSpendResponseDataToJSON } from './CreateCbxSpendResponseData.ts';
export interface CreateCbxSpendResponse {
	data: CreateCbxSpendResponseData;
}
export function CreateCbxSpendResponseFromJSON(json: any): CreateCbxSpendResponse {
	return CreateCbxSpendResponseFromJSONTyped(json, false);
}
export function CreateCbxSpendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSpendResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxSpendResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxSpendResponseToJSON(value?: CreateCbxSpendResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxSpendResponseDataToJSON(value.data),
	};
}
