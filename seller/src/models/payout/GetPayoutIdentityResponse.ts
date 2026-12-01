import { GetPayoutIdentityResponseData, GetPayoutIdentityResponseDataFromJSON, GetPayoutIdentityResponseDataToJSON } from './GetPayoutIdentityResponseData.ts';
export interface GetPayoutIdentityResponse {
	data: GetPayoutIdentityResponseData;
}
export function GetPayoutIdentityResponseFromJSON(json: any): GetPayoutIdentityResponse {
	return GetPayoutIdentityResponseFromJSONTyped(json, false);
}
export function GetPayoutIdentityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutIdentityResponse {
	if (json == null) return json;
	return {
		'data': GetPayoutIdentityResponseDataFromJSON(json['data']),
	};
}
export function GetPayoutIdentityResponseToJSON(value?: GetPayoutIdentityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPayoutIdentityResponseDataToJSON(value.data),
	};
}
