import { CreateFundingDrawQuoteResponseData, CreateFundingDrawQuoteResponseDataFromJSON, CreateFundingDrawQuoteResponseDataToJSON } from './CreateFundingDrawQuoteResponseData.ts';
export interface CreateFundingDrawQuoteResponse {
	data: CreateFundingDrawQuoteResponseData;
}
export function CreateFundingDrawQuoteResponseFromJSON(json: any): CreateFundingDrawQuoteResponse {
	return CreateFundingDrawQuoteResponseFromJSONTyped(json, false);
}
export function CreateFundingDrawQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawQuoteResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingDrawQuoteResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingDrawQuoteResponseToJSON(value?: CreateFundingDrawQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingDrawQuoteResponseDataToJSON(value.data),
	};
}
