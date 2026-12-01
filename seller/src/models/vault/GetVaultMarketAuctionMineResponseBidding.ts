export interface GetVaultMarketAuctionMineResponseBidding {
	maxCents?: number | null;
	leading: boolean;
	won: boolean;
	id: string;
	status: string;
	outcome?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	priceCents?: number | null;
	bidCount: number;
	endsAt: string;
}
export function GetVaultMarketAuctionMineResponseBiddingFromJSON(json: any): GetVaultMarketAuctionMineResponseBidding {
	return GetVaultMarketAuctionMineResponseBiddingFromJSONTyped(json, false);
}
export function GetVaultMarketAuctionMineResponseBiddingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionMineResponseBidding {
	if (json == null) return json;
	return {
		'maxCents': json['maxCents'] ?? undefined,
		'leading': json['leading'],
		'won': json['won'],
		'id': json['id'],
		'status': json['status'],
		'outcome': json['outcome'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'bidCount': json['bidCount'],
		'endsAt': json['endsAt'],
	};
}
export function GetVaultMarketAuctionMineResponseBiddingToJSON(value?: GetVaultMarketAuctionMineResponseBidding | null): any {
	if (value == null) return value;
	return {
		'maxCents': value.maxCents,
		'leading': value.leading,
		'won': value.won,
		'id': value.id,
		'status': value.status,
		'outcome': value.outcome,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
		'bidCount': value.bidCount,
		'endsAt': value.endsAt,
	};
}
