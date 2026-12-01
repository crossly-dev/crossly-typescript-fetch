import { FundingPoolResponseData, FundingPoolResponseDataFromJSON, FundingPoolResponseDataToJSON } from '../common/FundingPoolResponseData.ts';
export interface CreateFundingPoolStakeResponseData {
	duplicate: boolean;
	view: FundingPoolResponseData;
}
export function CreateFundingPoolStakeResponseDataFromJSON(json: any): CreateFundingPoolStakeResponseData {
	return CreateFundingPoolStakeResponseDataFromJSONTyped(json, false);
}
export function CreateFundingPoolStakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPoolStakeResponseData {
	if (json == null) return json;
	return {
		'duplicate': json['duplicate'],
		'view': FundingPoolResponseDataFromJSON(json['view']),
	};
}
export function CreateFundingPoolStakeResponseDataToJSON(value?: CreateFundingPoolStakeResponseData | null): any {
	if (value == null) return value;
	return {
		'duplicate': value.duplicate,
		'view': FundingPoolResponseDataToJSON(value.view),
	};
}
