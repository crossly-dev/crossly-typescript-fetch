import { CreateFundingPoolStakeResponseData, CreateFundingPoolStakeResponseDataFromJSON, CreateFundingPoolStakeResponseDataToJSON } from './CreateFundingPoolStakeResponseData.ts';
export interface CreateFundingPoolStakeResponse {
	data: CreateFundingPoolStakeResponseData;
}
export function CreateFundingPoolStakeResponseFromJSON(json: any): CreateFundingPoolStakeResponse {
	return CreateFundingPoolStakeResponseFromJSONTyped(json, false);
}
export function CreateFundingPoolStakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPoolStakeResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingPoolStakeResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingPoolStakeResponseToJSON(value?: CreateFundingPoolStakeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingPoolStakeResponseDataToJSON(value.data),
	};
}
