import { GetBuyerRentalEligibilityResponseData, GetBuyerRentalEligibilityResponseDataFromJSON, GetBuyerRentalEligibilityResponseDataToJSON } from './GetBuyerRentalEligibilityResponseData.ts';
export interface GetBuyerRentalEligibilityResponse {
	data: GetBuyerRentalEligibilityResponseData;
}
export function GetBuyerRentalEligibilityResponseFromJSON(json: any): GetBuyerRentalEligibilityResponse {
	return GetBuyerRentalEligibilityResponseFromJSONTyped(json, false);
}
export function GetBuyerRentalEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalEligibilityResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerRentalEligibilityResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerRentalEligibilityResponseToJSON(value?: GetBuyerRentalEligibilityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerRentalEligibilityResponseDataToJSON(value.data),
	};
}
