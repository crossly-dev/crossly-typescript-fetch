import { exists } from '../../runtime.ts';
import { GetSpatialAuctionRoomResponseDataAuction, GetSpatialAuctionRoomResponseDataAuctionFromJSON, GetSpatialAuctionRoomResponseDataAuctionToJSON } from './GetSpatialAuctionRoomResponseDataAuction.ts';
export interface GetSpatialAuctionRoomResponseData {
	sceneId: string;
	hosting: boolean;
	auction?: GetSpatialAuctionRoomResponseDataAuction | null;
}
export function GetSpatialAuctionRoomResponseDataFromJSON(json: any): GetSpatialAuctionRoomResponseData {
	return GetSpatialAuctionRoomResponseDataFromJSONTyped(json, false);
}
export function GetSpatialAuctionRoomResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAuctionRoomResponseData {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'hosting': json['hosting'],
		'auction': !exists(json, 'auction') ? undefined : GetSpatialAuctionRoomResponseDataAuctionFromJSON(json['auction']),
	};
}
export function GetSpatialAuctionRoomResponseDataToJSON(value?: GetSpatialAuctionRoomResponseData | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'hosting': value.hosting,
		'auction': GetSpatialAuctionRoomResponseDataAuctionToJSON(value.auction),
	};
}
