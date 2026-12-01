import { CreateCbxAccrualResponseData, CreateCbxAccrualResponseDataFromJSON, CreateCbxAccrualResponseDataToJSON } from './CreateCbxAccrualResponseData.ts';
export interface CreateCbxAccrualResponse {
	data: CreateCbxAccrualResponseData;
}
export function CreateCbxAccrualResponseFromJSON(json: any): CreateCbxAccrualResponse {
	return CreateCbxAccrualResponseFromJSONTyped(json, false);
}
export function CreateCbxAccrualResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxAccrualResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxAccrualResponseToJSON(value?: CreateCbxAccrualResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxAccrualResponseDataToJSON(value.data),
	};
}
