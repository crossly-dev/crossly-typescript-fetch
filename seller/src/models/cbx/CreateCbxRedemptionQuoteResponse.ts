import { CreateCbxRedemptionQuoteResponseData, CreateCbxRedemptionQuoteResponseDataFromJSON, CreateCbxRedemptionQuoteResponseDataToJSON } from './CreateCbxRedemptionQuoteResponseData.ts';
export interface CreateCbxRedemptionQuoteResponse {
	data: CreateCbxRedemptionQuoteResponseData;
}
export function CreateCbxRedemptionQuoteResponseFromJSON(json: any): CreateCbxRedemptionQuoteResponse {
	return CreateCbxRedemptionQuoteResponseFromJSONTyped(json, false);
}
export function CreateCbxRedemptionQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRedemptionQuoteResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxRedemptionQuoteResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxRedemptionQuoteResponseToJSON(value?: CreateCbxRedemptionQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxRedemptionQuoteResponseDataToJSON(value.data),
	};
}
