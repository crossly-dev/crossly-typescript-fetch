import { GetBuyerListingAudioSummaryResponseData, GetBuyerListingAudioSummaryResponseDataFromJSON, GetBuyerListingAudioSummaryResponseDataToJSON } from './GetBuyerListingAudioSummaryResponseData.ts';
export interface GetBuyerListingAudioSummaryResponse {
	data: GetBuyerListingAudioSummaryResponseData;
}
export function GetBuyerListingAudioSummaryResponseFromJSON(json: any): GetBuyerListingAudioSummaryResponse {
	return GetBuyerListingAudioSummaryResponseFromJSONTyped(json, false);
}
export function GetBuyerListingAudioSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingAudioSummaryResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerListingAudioSummaryResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerListingAudioSummaryResponseToJSON(value?: GetBuyerListingAudioSummaryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerListingAudioSummaryResponseDataToJSON(value.data),
	};
}
