import { CreateCbxClaimQuoteResponseData, CreateCbxClaimQuoteResponseDataFromJSON, CreateCbxClaimQuoteResponseDataToJSON } from './CreateCbxClaimQuoteResponseData.ts';
export interface CreateCbxClaimQuoteResponse {
	data: CreateCbxClaimQuoteResponseData;
}
export function CreateCbxClaimQuoteResponseFromJSON(json: any): CreateCbxClaimQuoteResponse {
	return CreateCbxClaimQuoteResponseFromJSONTyped(json, false);
}
export function CreateCbxClaimQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimQuoteResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxClaimQuoteResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxClaimQuoteResponseToJSON(value?: CreateCbxClaimQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxClaimQuoteResponseDataToJSON(value.data),
	};
}
