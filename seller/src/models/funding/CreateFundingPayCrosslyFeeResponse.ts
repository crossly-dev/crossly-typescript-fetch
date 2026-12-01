import { CreateFundingPayCrosslyFeeResponseData, CreateFundingPayCrosslyFeeResponseDataFromJSON, CreateFundingPayCrosslyFeeResponseDataToJSON } from './CreateFundingPayCrosslyFeeResponseData.ts';
export interface CreateFundingPayCrosslyFeeResponse {
	data: CreateFundingPayCrosslyFeeResponseData;
}
export function CreateFundingPayCrosslyFeeResponseFromJSON(json: any): CreateFundingPayCrosslyFeeResponse {
	return CreateFundingPayCrosslyFeeResponseFromJSONTyped(json, false);
}
export function CreateFundingPayCrosslyFeeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayCrosslyFeeResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingPayCrosslyFeeResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingPayCrosslyFeeResponseToJSON(value?: CreateFundingPayCrosslyFeeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingPayCrosslyFeeResponseDataToJSON(value.data),
	};
}
