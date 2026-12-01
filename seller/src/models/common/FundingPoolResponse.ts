import { FundingPoolResponseData, FundingPoolResponseDataFromJSON, FundingPoolResponseDataToJSON } from './FundingPoolResponseData.ts';
export interface FundingPoolResponse {
	data: FundingPoolResponseData;
}
export function FundingPoolResponseFromJSON(json: any): FundingPoolResponse {
	return FundingPoolResponseFromJSONTyped(json, false);
}
export function FundingPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponse {
	if (json == null) return json;
	return {
		'data': FundingPoolResponseDataFromJSON(json['data']),
	};
}
export function FundingPoolResponseToJSON(value?: FundingPoolResponse | null): any {
	if (value == null) return value;
	return {
		'data': FundingPoolResponseDataToJSON(value.data),
	};
}
