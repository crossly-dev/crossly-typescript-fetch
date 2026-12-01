import { GetSponsoredAdBillingResponseDataFunds, GetSponsoredAdBillingResponseDataFundsFromJSON, GetSponsoredAdBillingResponseDataFundsToJSON } from './GetSponsoredAdBillingResponseDataFunds.ts';
export interface GetSponsoredAdFundResponse {
	data: GetSponsoredAdBillingResponseDataFunds;
}
export function GetSponsoredAdFundResponseFromJSON(json: any): GetSponsoredAdFundResponse {
	return GetSponsoredAdFundResponseFromJSONTyped(json, false);
}
export function GetSponsoredAdFundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdFundResponse {
	if (json == null) return json;
	return {
		'data': GetSponsoredAdBillingResponseDataFundsFromJSON(json['data']),
	};
}
export function GetSponsoredAdFundResponseToJSON(value?: GetSponsoredAdFundResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSponsoredAdBillingResponseDataFundsToJSON(value.data),
	};
}
