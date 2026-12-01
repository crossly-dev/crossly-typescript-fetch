import { GetSponsoredAdBillingStatementResponseData, GetSponsoredAdBillingStatementResponseDataFromJSON, GetSponsoredAdBillingStatementResponseDataToJSON } from './GetSponsoredAdBillingStatementResponseData.ts';
export interface GetSponsoredAdBillingStatementResponse {
	data: GetSponsoredAdBillingStatementResponseData;
}
export function GetSponsoredAdBillingStatementResponseFromJSON(json: any): GetSponsoredAdBillingStatementResponse {
	return GetSponsoredAdBillingStatementResponseFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingStatementResponse {
	if (json == null) return json;
	return {
		'data': GetSponsoredAdBillingStatementResponseDataFromJSON(json['data']),
	};
}
export function GetSponsoredAdBillingStatementResponseToJSON(value?: GetSponsoredAdBillingStatementResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSponsoredAdBillingStatementResponseDataToJSON(value.data),
	};
}
