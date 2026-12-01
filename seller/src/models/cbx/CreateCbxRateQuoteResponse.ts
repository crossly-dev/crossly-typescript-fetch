import { CreateCbxRateQuoteResponseData, CreateCbxRateQuoteResponseDataFromJSON, CreateCbxRateQuoteResponseDataToJSON } from './CreateCbxRateQuoteResponseData.ts';
export interface CreateCbxRateQuoteResponse {
	data: CreateCbxRateQuoteResponseData;
}
export function CreateCbxRateQuoteResponseFromJSON(json: any): CreateCbxRateQuoteResponse {
	return CreateCbxRateQuoteResponseFromJSONTyped(json, false);
}
export function CreateCbxRateQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRateQuoteResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxRateQuoteResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxRateQuoteResponseToJSON(value?: CreateCbxRateQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxRateQuoteResponseDataToJSON(value.data),
	};
}
