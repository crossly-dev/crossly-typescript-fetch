import { GetSpatialAuctionPublicResponseDataAuction, GetSpatialAuctionPublicResponseDataAuctionFromJSON, GetSpatialAuctionPublicResponseDataAuctionToJSON } from './GetSpatialAuctionPublicResponseDataAuction.ts';
export interface GetSpatialAuctionPublicResponseData {
	sceneId: string;
	publicSlug: string;
	auction: GetSpatialAuctionPublicResponseDataAuction;
}
export function GetSpatialAuctionPublicResponseDataFromJSON(json: any): GetSpatialAuctionPublicResponseData {
	return GetSpatialAuctionPublicResponseDataFromJSONTyped(json, false);
}
export function GetSpatialAuctionPublicResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAuctionPublicResponseData {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'publicSlug': json['publicSlug'],
		'auction': GetSpatialAuctionPublicResponseDataAuctionFromJSON(json['auction']),
	};
}
export function GetSpatialAuctionPublicResponseDataToJSON(value?: GetSpatialAuctionPublicResponseData | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'publicSlug': value.publicSlug,
		'auction': GetSpatialAuctionPublicResponseDataAuctionToJSON(value.auction),
	};
}
