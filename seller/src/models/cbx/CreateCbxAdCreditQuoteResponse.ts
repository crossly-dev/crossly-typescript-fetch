import { CreateCbxAdCreditQuoteResponseData, CreateCbxAdCreditQuoteResponseDataFromJSON, CreateCbxAdCreditQuoteResponseDataToJSON } from './CreateCbxAdCreditQuoteResponseData.ts';
export interface CreateCbxAdCreditQuoteResponse {
	data: CreateCbxAdCreditQuoteResponseData;
}
export function CreateCbxAdCreditQuoteResponseFromJSON(json: any): CreateCbxAdCreditQuoteResponse {
	return CreateCbxAdCreditQuoteResponseFromJSONTyped(json, false);
}
export function CreateCbxAdCreditQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditQuoteResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxAdCreditQuoteResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxAdCreditQuoteResponseToJSON(value?: CreateCbxAdCreditQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxAdCreditQuoteResponseDataToJSON(value.data),
	};
}
