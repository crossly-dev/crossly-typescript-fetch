import { GetBuyerListingBoughtTogetherResponseData, GetBuyerListingBoughtTogetherResponseDataFromJSON, GetBuyerListingBoughtTogetherResponseDataToJSON } from './GetBuyerListingBoughtTogetherResponseData.ts';
export interface GetBuyerListingBoughtTogetherResponse {
	data: GetBuyerListingBoughtTogetherResponseData;
}
export function GetBuyerListingBoughtTogetherResponseFromJSON(json: any): GetBuyerListingBoughtTogetherResponse {
	return GetBuyerListingBoughtTogetherResponseFromJSONTyped(json, false);
}
export function GetBuyerListingBoughtTogetherResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBoughtTogetherResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerListingBoughtTogetherResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerListingBoughtTogetherResponseToJSON(value?: GetBuyerListingBoughtTogetherResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerListingBoughtTogetherResponseDataToJSON(value.data),
	};
}
