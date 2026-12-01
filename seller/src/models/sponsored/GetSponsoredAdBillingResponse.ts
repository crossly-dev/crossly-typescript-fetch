import { GetSponsoredAdBillingResponseData, GetSponsoredAdBillingResponseDataFromJSON, GetSponsoredAdBillingResponseDataToJSON } from './GetSponsoredAdBillingResponseData.ts';
export interface GetSponsoredAdBillingResponse {
	data: GetSponsoredAdBillingResponseData;
}
export function GetSponsoredAdBillingResponseFromJSON(json: any): GetSponsoredAdBillingResponse {
	return GetSponsoredAdBillingResponseFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponse {
	if (json == null) return json;
	return {
		'data': GetSponsoredAdBillingResponseDataFromJSON(json['data']),
	};
}
export function GetSponsoredAdBillingResponseToJSON(value?: GetSponsoredAdBillingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSponsoredAdBillingResponseDataToJSON(value.data),
	};
}
