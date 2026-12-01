import { GetAccountIdentityVerificationResponseData, GetAccountIdentityVerificationResponseDataFromJSON, GetAccountIdentityVerificationResponseDataToJSON } from './GetAccountIdentityVerificationResponseData.ts';
export interface GetAccountIdentityVerificationResponse {
	data: GetAccountIdentityVerificationResponseData;
}
export function GetAccountIdentityVerificationResponseFromJSON(json: any): GetAccountIdentityVerificationResponse {
	return GetAccountIdentityVerificationResponseFromJSONTyped(json, false);
}
export function GetAccountIdentityVerificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountIdentityVerificationResponse {
	if (json == null) return json;
	return {
		'data': GetAccountIdentityVerificationResponseDataFromJSON(json['data']),
	};
}
export function GetAccountIdentityVerificationResponseToJSON(value?: GetAccountIdentityVerificationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAccountIdentityVerificationResponseDataToJSON(value.data),
	};
}
