import { CreateCbxCreditDrawResponseData, CreateCbxCreditDrawResponseDataFromJSON, CreateCbxCreditDrawResponseDataToJSON } from './CreateCbxCreditDrawResponseData.ts';
export interface CreateCbxCreditDrawResponse {
	data: CreateCbxCreditDrawResponseData;
}
export function CreateCbxCreditDrawResponseFromJSON(json: any): CreateCbxCreditDrawResponse {
	return CreateCbxCreditDrawResponseFromJSONTyped(json, false);
}
export function CreateCbxCreditDrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditDrawResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxCreditDrawResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxCreditDrawResponseToJSON(value?: CreateCbxCreditDrawResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxCreditDrawResponseDataToJSON(value.data),
	};
}
