import { CreateFundingRepayResponseData, CreateFundingRepayResponseDataFromJSON, CreateFundingRepayResponseDataToJSON } from './CreateFundingRepayResponseData.ts';
export interface CreateFundingRepayResponse {
	data: CreateFundingRepayResponseData;
}
export function CreateFundingRepayResponseFromJSON(json: any): CreateFundingRepayResponse {
	return CreateFundingRepayResponseFromJSONTyped(json, false);
}
export function CreateFundingRepayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingRepayResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingRepayResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingRepayResponseToJSON(value?: CreateFundingRepayResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingRepayResponseDataToJSON(value.data),
	};
}
