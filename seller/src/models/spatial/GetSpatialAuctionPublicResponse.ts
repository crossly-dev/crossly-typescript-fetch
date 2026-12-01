import { GetSpatialAuctionPublicResponseData, GetSpatialAuctionPublicResponseDataFromJSON, GetSpatialAuctionPublicResponseDataToJSON } from './GetSpatialAuctionPublicResponseData.ts';
export interface GetSpatialAuctionPublicResponse {
	data: GetSpatialAuctionPublicResponseData;
}
export function GetSpatialAuctionPublicResponseFromJSON(json: any): GetSpatialAuctionPublicResponse {
	return GetSpatialAuctionPublicResponseFromJSONTyped(json, false);
}
export function GetSpatialAuctionPublicResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAuctionPublicResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialAuctionPublicResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialAuctionPublicResponseToJSON(value?: GetSpatialAuctionPublicResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialAuctionPublicResponseDataToJSON(value.data),
	};
}
