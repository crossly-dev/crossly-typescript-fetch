export interface ListVaultMarketAuctionsItemLots {
	id: string;
	lotNumber: number;
	status: string;
	title?: string | null;
	imageUrl?: string | null;
	bookKey: string;
	markCents?: number | null;
	priceCents?: number | null;
	bidCount: number;
	endsAt: string;
	hasReserve: boolean;
	featuredStreamId?: string | null;
}
export function ListVaultMarketAuctionsItemLotsFromJSON(json: any): ListVaultMarketAuctionsItemLots {
	return ListVaultMarketAuctionsItemLotsFromJSONTyped(json, false);
}
export function ListVaultMarketAuctionsItemLotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAuctionsItemLots {
	if (json == null) return json;
	return {
		'id': json['id'],
		'lotNumber': json['lotNumber'],
		'status': json['status'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'],
		'markCents': json['markCents'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'bidCount': json['bidCount'],
		'endsAt': json['endsAt'],
		'hasReserve': json['hasReserve'],
		'featuredStreamId': json['featuredStreamId'] ?? undefined,
	};
}
export function ListVaultMarketAuctionsItemLotsToJSON(value?: ListVaultMarketAuctionsItemLots | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'lotNumber': value.lotNumber,
		'status': value.status,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'priceCents': value.priceCents,
		'bidCount': value.bidCount,
		'endsAt': value.endsAt,
		'hasReserve': value.hasReserve,
		'featuredStreamId': value.featuredStreamId,
	};
}
