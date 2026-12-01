import { CreateRestockOrderPayWithFundingResponseData, CreateRestockOrderPayWithFundingResponseDataFromJSON, CreateRestockOrderPayWithFundingResponseDataToJSON } from './CreateRestockOrderPayWithFundingResponseData.ts';
export interface CreateRestockOrderPayWithFundingResponse {
	data: CreateRestockOrderPayWithFundingResponseData;
}
export function CreateRestockOrderPayWithFundingResponseFromJSON(json: any): CreateRestockOrderPayWithFundingResponse {
	return CreateRestockOrderPayWithFundingResponseFromJSONTyped(json, false);
}
export function CreateRestockOrderPayWithFundingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderPayWithFundingResponse {
	if (json == null) return json;
	return {
		'data': CreateRestockOrderPayWithFundingResponseDataFromJSON(json['data']),
	};
}
export function CreateRestockOrderPayWithFundingResponseToJSON(value?: CreateRestockOrderPayWithFundingResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateRestockOrderPayWithFundingResponseDataToJSON(value.data),
	};
}
