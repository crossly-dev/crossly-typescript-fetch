import { CreateCbxSpendReverseResponseData, CreateCbxSpendReverseResponseDataFromJSON, CreateCbxSpendReverseResponseDataToJSON } from './CreateCbxSpendReverseResponseData.ts';
export interface CreateCbxSpendReverseResponse {
	data: CreateCbxSpendReverseResponseData;
}
export function CreateCbxSpendReverseResponseFromJSON(json: any): CreateCbxSpendReverseResponse {
	return CreateCbxSpendReverseResponseFromJSONTyped(json, false);
}
export function CreateCbxSpendReverseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSpendReverseResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxSpendReverseResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxSpendReverseResponseToJSON(value?: CreateCbxSpendReverseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxSpendReverseResponseDataToJSON(value.data),
	};
}
