export interface AuctionRoom {
	auction: string;
	room?: string | null;
}
export function AuctionRoomFromJSON(json: any): AuctionRoom {
	return AuctionRoomFromJSONTyped(json, false);
}
export function AuctionRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): AuctionRoom {
	if (json == null) return json;
	return {
		'auction': json['auction'],
		'room': json['room'] ?? undefined,
	};
}
export function AuctionRoomToJSON(value?: AuctionRoom | null): any {
	if (value == null) return value;
	return {
		'auction': value.auction,
		'room': value.room,
	};
}
