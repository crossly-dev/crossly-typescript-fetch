import { GetFundingSpendableResponseData, GetFundingSpendableResponseDataFromJSON, GetFundingSpendableResponseDataToJSON } from './GetFundingSpendableResponseData.ts';
export interface GetFundingSpendableResponse {
	data: GetFundingSpendableResponseData;
}
export function GetFundingSpendableResponseFromJSON(json: any): GetFundingSpendableResponse {
	return GetFundingSpendableResponseFromJSONTyped(json, false);
}
export function GetFundingSpendableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingSpendableResponse {
	if (json == null) return json;
	return {
		'data': GetFundingSpendableResponseDataFromJSON(json['data']),
	};
}
export function GetFundingSpendableResponseToJSON(value?: GetFundingSpendableResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetFundingSpendableResponseDataToJSON(value.data),
	};
}
