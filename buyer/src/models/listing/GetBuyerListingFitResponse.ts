import { GetBuyerListingFitResponseData, GetBuyerListingFitResponseDataFromJSON, GetBuyerListingFitResponseDataToJSON } from './GetBuyerListingFitResponseData.ts';
export interface GetBuyerListingFitResponse {
	data: GetBuyerListingFitResponseData;
}
export function GetBuyerListingFitResponseFromJSON(json: any): GetBuyerListingFitResponse {
	return GetBuyerListingFitResponseFromJSONTyped(json, false);
}
export function GetBuyerListingFitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerListingFitResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerListingFitResponseToJSON(value?: GetBuyerListingFitResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerListingFitResponseDataToJSON(value.data),
	};
}
