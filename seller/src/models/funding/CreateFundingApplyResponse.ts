import { CreateFundingApplyResponseData, CreateFundingApplyResponseDataFromJSON, CreateFundingApplyResponseDataToJSON } from './CreateFundingApplyResponseData.ts';
export interface CreateFundingApplyResponse {
	data: CreateFundingApplyResponseData;
}
export function CreateFundingApplyResponseFromJSON(json: any): CreateFundingApplyResponse {
	return CreateFundingApplyResponseFromJSONTyped(json, false);
}
export function CreateFundingApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingApplyResponseToJSON(value?: CreateFundingApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingApplyResponseDataToJSON(value.data),
	};
}
