import { GetBrandingBusinessVerificationResponseData, GetBrandingBusinessVerificationResponseDataFromJSON, GetBrandingBusinessVerificationResponseDataToJSON } from './GetBrandingBusinessVerificationResponseData.ts';
export interface GetBrandingBusinessVerificationResponse {
	data: GetBrandingBusinessVerificationResponseData;
}
export function GetBrandingBusinessVerificationResponseFromJSON(json: any): GetBrandingBusinessVerificationResponse {
	return GetBrandingBusinessVerificationResponseFromJSONTyped(json, false);
}
export function GetBrandingBusinessVerificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBusinessVerificationResponse {
	if (json == null) return json;
	return {
		'data': GetBrandingBusinessVerificationResponseDataFromJSON(json['data']),
	};
}
export function GetBrandingBusinessVerificationResponseToJSON(value?: GetBrandingBusinessVerificationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBrandingBusinessVerificationResponseDataToJSON(value.data),
	};
}
