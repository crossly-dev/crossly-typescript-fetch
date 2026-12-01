import { GetBuyerOrderEligibilityResponseData, GetBuyerOrderEligibilityResponseDataFromJSON, GetBuyerOrderEligibilityResponseDataToJSON } from './GetBuyerOrderEligibilityResponseData.ts';
export interface GetBuyerOrderEligibilityResponse {
	data: GetBuyerOrderEligibilityResponseData;
}
export function GetBuyerOrderEligibilityResponseFromJSON(json: any): GetBuyerOrderEligibilityResponse {
	return GetBuyerOrderEligibilityResponseFromJSONTyped(json, false);
}
export function GetBuyerOrderEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderEligibilityResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerOrderEligibilityResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerOrderEligibilityResponseToJSON(value?: GetBuyerOrderEligibilityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerOrderEligibilityResponseDataToJSON(value.data),
	};
}
