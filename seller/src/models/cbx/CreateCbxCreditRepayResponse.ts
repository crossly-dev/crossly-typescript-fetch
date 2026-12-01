import { CreateCbxCreditRepayResponseData, CreateCbxCreditRepayResponseDataFromJSON, CreateCbxCreditRepayResponseDataToJSON } from './CreateCbxCreditRepayResponseData.ts';
export interface CreateCbxCreditRepayResponse {
	data: CreateCbxCreditRepayResponseData;
}
export function CreateCbxCreditRepayResponseFromJSON(json: any): CreateCbxCreditRepayResponse {
	return CreateCbxCreditRepayResponseFromJSONTyped(json, false);
}
export function CreateCbxCreditRepayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditRepayResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxCreditRepayResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxCreditRepayResponseToJSON(value?: CreateCbxCreditRepayResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxCreditRepayResponseDataToJSON(value.data),
	};
}
