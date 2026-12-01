import { GetBuyerListingTryOnResponseData, GetBuyerListingTryOnResponseDataFromJSON, GetBuyerListingTryOnResponseDataToJSON } from './GetBuyerListingTryOnResponseData.ts';
export interface GetBuyerListingTryOnResponse {
	data: GetBuyerListingTryOnResponseData;
}
export function GetBuyerListingTryOnResponseFromJSON(json: any): GetBuyerListingTryOnResponse {
	return GetBuyerListingTryOnResponseFromJSONTyped(json, false);
}
export function GetBuyerListingTryOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingTryOnResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerListingTryOnResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerListingTryOnResponseToJSON(value?: GetBuyerListingTryOnResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerListingTryOnResponseDataToJSON(value.data),
	};
}
