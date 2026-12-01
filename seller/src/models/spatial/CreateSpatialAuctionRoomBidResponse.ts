export interface CreateSpatialAuctionRoomBidResponse {
	ok: boolean;
	sceneId: string;
	sessionId: string;
	lotId: string;
	amountCents: number;
	topic: string;
}
export function CreateSpatialAuctionRoomBidResponseFromJSON(json: any): CreateSpatialAuctionRoomBidResponse {
	return CreateSpatialAuctionRoomBidResponseFromJSONTyped(json, false);
}
export function CreateSpatialAuctionRoomBidResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialAuctionRoomBidResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'sceneId': json['sceneId'],
		'sessionId': json['sessionId'],
		'lotId': json['lotId'],
		'amountCents': json['amountCents'],
		'topic': json['topic'],
	};
}
export function CreateSpatialAuctionRoomBidResponseToJSON(value?: CreateSpatialAuctionRoomBidResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'sceneId': value.sceneId,
		'sessionId': value.sessionId,
		'lotId': value.lotId,
		'amountCents': value.amountCents,
		'topic': value.topic,
	};
}
