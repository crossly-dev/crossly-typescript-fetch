export interface GetBuyerVaultMarketShareResponseSubscriptions {
	id: string;
	seriesId: string;
	shares: number;
	priceCents: number;
	amountCents: number;
	status: string;
	venue: string;
	allocatedShares?: number | null;
	earlyAccess: boolean;
	drawRank?: number | null;
	jointVaultId?: string | null;
	note?: string | null;
	createdAt: string;
	allocatedAt?: string | null;
	refundedAt?: string | null;
}
export function GetBuyerVaultMarketShareResponseSubscriptionsFromJSON(json: any): GetBuyerVaultMarketShareResponseSubscriptions {
	return GetBuyerVaultMarketShareResponseSubscriptionsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareResponseSubscriptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponseSubscriptions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'seriesId': json['seriesId'],
		'shares': json['shares'],
		'priceCents': json['priceCents'],
		'amountCents': json['amountCents'],
		'status': json['status'],
		'venue': json['venue'],
		'allocatedShares': json['allocatedShares'] ?? undefined,
		'earlyAccess': json['earlyAccess'],
		'drawRank': json['drawRank'] ?? undefined,
		'jointVaultId': json['jointVaultId'] ?? undefined,
		'note': json['note'] ?? undefined,
		'createdAt': json['createdAt'],
		'allocatedAt': json['allocatedAt'] ?? undefined,
		'refundedAt': json['refundedAt'] ?? undefined,
	};
}
export function GetBuyerVaultMarketShareResponseSubscriptionsToJSON(value?: GetBuyerVaultMarketShareResponseSubscriptions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'seriesId': value.seriesId,
		'shares': value.shares,
		'priceCents': value.priceCents,
		'amountCents': value.amountCents,
		'status': value.status,
		'venue': value.venue,
		'allocatedShares': value.allocatedShares,
		'earlyAccess': value.earlyAccess,
		'drawRank': value.drawRank,
		'jointVaultId': value.jointVaultId,
		'note': value.note,
		'createdAt': value.createdAt,
		'allocatedAt': value.allocatedAt,
		'refundedAt': value.refundedAt,
	};
}
