import { CreateCbxAdCreditSpendResponseData, CreateCbxAdCreditSpendResponseDataFromJSON, CreateCbxAdCreditSpendResponseDataToJSON } from './CreateCbxAdCreditSpendResponseData.ts';
export interface CreateCbxAdCreditSpendResponse {
	data: CreateCbxAdCreditSpendResponseData;
}
export function CreateCbxAdCreditSpendResponseFromJSON(json: any): CreateCbxAdCreditSpendResponse {
	return CreateCbxAdCreditSpendResponseFromJSONTyped(json, false);
}
export function CreateCbxAdCreditSpendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditSpendResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxAdCreditSpendResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxAdCreditSpendResponseToJSON(value?: CreateCbxAdCreditSpendResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxAdCreditSpendResponseDataToJSON(value.data),
	};
}
