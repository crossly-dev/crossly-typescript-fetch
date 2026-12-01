export interface ListBuyerAuctionBidsItem {
	/** "You" for your own bids; otherwise anonymised, e.g. "a***e (12)". */
	bidder: string;
	amountCents: number;
	placedAt?: string | null;
}
export function ListBuyerAuctionBidsItemFromJSON(json: any): ListBuyerAuctionBidsItem {
	return ListBuyerAuctionBidsItemFromJSONTyped(json, false);
}
export function ListBuyerAuctionBidsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerAuctionBidsItem {
	if (json == null) return json;
	return {
		'bidder': json['bidder'],
		'amountCents': json['amountCents'],
		'placedAt': json['placedAt'] ?? undefined,
	};
}
export function ListBuyerAuctionBidsItemToJSON(value?: ListBuyerAuctionBidsItem | null): any {
	if (value == null) return value;
	return {
		'bidder': value.bidder,
		'amountCents': value.amountCents,
		'placedAt': value.placedAt,
	};
}
