import { GetAnalyticOfferResponseData, GetAnalyticOfferResponseDataFromJSON, GetAnalyticOfferResponseDataToJSON } from './GetAnalyticOfferResponseData.ts';
export interface GetAnalyticOfferResponse {
	data: GetAnalyticOfferResponseData;
}
export function GetAnalyticOfferResponseFromJSON(json: any): GetAnalyticOfferResponse {
	return GetAnalyticOfferResponseFromJSONTyped(json, false);
}
export function GetAnalyticOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticOfferResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticOfferResponseToJSON(value?: GetAnalyticOfferResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticOfferResponseDataToJSON(value.data),
	};
}
