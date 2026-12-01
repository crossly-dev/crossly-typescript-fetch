import { GetSponsoredAdReportResponseData, GetSponsoredAdReportResponseDataFromJSON, GetSponsoredAdReportResponseDataToJSON } from './GetSponsoredAdReportResponseData.ts';
export interface GetSponsoredAdReportResponse {
	data: GetSponsoredAdReportResponseData;
}
export function GetSponsoredAdReportResponseFromJSON(json: any): GetSponsoredAdReportResponse {
	return GetSponsoredAdReportResponseFromJSONTyped(json, false);
}
export function GetSponsoredAdReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdReportResponse {
	if (json == null) return json;
	return {
		'data': GetSponsoredAdReportResponseDataFromJSON(json['data']),
	};
}
export function GetSponsoredAdReportResponseToJSON(value?: GetSponsoredAdReportResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSponsoredAdReportResponseDataToJSON(value.data),
	};
}
