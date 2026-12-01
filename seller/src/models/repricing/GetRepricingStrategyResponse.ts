import { GetRepricingStrategyResponseData, GetRepricingStrategyResponseDataFromJSON, GetRepricingStrategyResponseDataToJSON } from './GetRepricingStrategyResponseData.ts';
export interface GetRepricingStrategyResponse {
	data: GetRepricingStrategyResponseData;
}
export function GetRepricingStrategyResponseFromJSON(json: any): GetRepricingStrategyResponse {
	return GetRepricingStrategyResponseFromJSONTyped(json, false);
}
export function GetRepricingStrategyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRepricingStrategyResponse {
	if (json == null) return json;
	return {
		'data': GetRepricingStrategyResponseDataFromJSON(json['data']),
	};
}
export function GetRepricingStrategyResponseToJSON(value?: GetRepricingStrategyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetRepricingStrategyResponseDataToJSON(value.data),
	};
}
