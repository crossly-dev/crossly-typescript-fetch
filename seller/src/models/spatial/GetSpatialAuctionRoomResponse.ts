import { GetSpatialAuctionRoomResponseData, GetSpatialAuctionRoomResponseDataFromJSON, GetSpatialAuctionRoomResponseDataToJSON } from './GetSpatialAuctionRoomResponseData.ts';
export interface GetSpatialAuctionRoomResponse {
	data: GetSpatialAuctionRoomResponseData;
}
export function GetSpatialAuctionRoomResponseFromJSON(json: any): GetSpatialAuctionRoomResponse {
	return GetSpatialAuctionRoomResponseFromJSONTyped(json, false);
}
export function GetSpatialAuctionRoomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAuctionRoomResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialAuctionRoomResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialAuctionRoomResponseToJSON(value?: GetSpatialAuctionRoomResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialAuctionRoomResponseDataToJSON(value.data),
	};
}
