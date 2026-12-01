import { GetAdOffsiteEligibilityResponseData, GetAdOffsiteEligibilityResponseDataFromJSON, GetAdOffsiteEligibilityResponseDataToJSON } from './GetAdOffsiteEligibilityResponseData.ts';
export interface GetAdOffsiteEligibilityResponse {
	data: GetAdOffsiteEligibilityResponseData;
}
export function GetAdOffsiteEligibilityResponseFromJSON(json: any): GetAdOffsiteEligibilityResponse {
	return GetAdOffsiteEligibilityResponseFromJSONTyped(json, false);
}
export function GetAdOffsiteEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteEligibilityResponse {
	if (json == null) return json;
	return {
		'data': GetAdOffsiteEligibilityResponseDataFromJSON(json['data']),
	};
}
export function GetAdOffsiteEligibilityResponseToJSON(value?: GetAdOffsiteEligibilityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAdOffsiteEligibilityResponseDataToJSON(value.data),
	};
}
