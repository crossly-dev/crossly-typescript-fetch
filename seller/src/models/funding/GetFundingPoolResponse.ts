import { FundingPoolResponseDataPool, FundingPoolResponseDataPoolFromJSON, FundingPoolResponseDataPoolToJSON } from '../common/FundingPoolResponseDataPool.ts';
export interface GetFundingPoolResponse {
	data: FundingPoolResponseDataPool;
}
export function GetFundingPoolResponseFromJSON(json: any): GetFundingPoolResponse {
	return GetFundingPoolResponseFromJSONTyped(json, false);
}
export function GetFundingPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingPoolResponse {
	if (json == null) return json;
	return {
		'data': FundingPoolResponseDataPoolFromJSON(json['data']),
	};
}
export function GetFundingPoolResponseToJSON(value?: GetFundingPoolResponse | null): any {
	if (value == null) return value;
	return {
		'data': FundingPoolResponseDataPoolToJSON(value.data),
	};
}
