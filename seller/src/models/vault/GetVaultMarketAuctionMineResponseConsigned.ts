export interface GetVaultMarketAuctionMineResponseConsigned {
	hasReserve: boolean;
	reserveCents?: number | null;
	id: string;
	status: string;
	outcome?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	priceCents?: number | null;
	bidCount: number;
	endsAt: string;
}
export function GetVaultMarketAuctionMineResponseConsignedFromJSON(json: any): GetVaultMarketAuctionMineResponseConsigned {
	return GetVaultMarketAuctionMineResponseConsignedFromJSONTyped(json, false);
}
export function GetVaultMarketAuctionMineResponseConsignedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionMineResponseConsigned {
	if (json == null) return json;
	return {
		'hasReserve': json['hasReserve'],
		'reserveCents': json['reserveCents'] ?? undefined,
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
export function GetVaultMarketAuctionMineResponseConsignedToJSON(value?: GetVaultMarketAuctionMineResponseConsigned | null): any {
	if (value == null) return value;
	return {
		'hasReserve': value.hasReserve,
		'reserveCents': value.reserveCents,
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
